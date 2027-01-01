import type { NextApiRequest, NextApiResponse } from 'next'
import {
  MAX_FAST_ANSWER_GAPS,
  MIN_COMPLETION_MS,
  allowEntryEmailForIp,
  getClientIp,
  isSaneEmail,
} from '../../lib/abuse'
import {
  ENTRY_CONSENT_TEXT,
  ENTRY_CONSENT_VERSION,
  subscribeToMindSprintPlayers,
} from '../../lib/aweber'

const PRIZE_DRAW_LIVE = true
const MAX_CHALLENGE = 9
const MIN_ENTRY_SCORE = 8
const CLAIM_TTL_SECONDS = 2 * 24 * 60 * 60

type AttemptState = {
  challenge: number
  startedAt: string
  nextQuestion: number
  totalQuestions: number
  completed: boolean
  lastAnswerAt?: string
  fastAnswerGaps?: number
  completedAt?: string
  correctCount?: number
}

async function redisCommand<T = any>(
  command: Array<string | number>
): Promise<T> {
  const redisUrl = process.env.KV_REST_API_URL
  const redisToken = process.env.KV_REST_API_TOKEN

  if (!redisUrl || !redisToken) {
    throw new Error('Redis environment variables are missing')
  }

  const response = await fetch(redisUrl, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${redisToken}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(command),
  })

  const data = await response.json()

  if (!response.ok || data.error) {
    throw new Error(
      data.error || 'Redis request failed'
    )
  }

  return data.result
}

function getWeekKey(): string {
  const AEST_OFFSET_MS =
    10 * 60 * 60 * 1000

  const nowAest = new Date(
    Date.now() + AEST_OFFSET_MS
  )

  const day =
    nowAest.getUTCDay()

  const daysSinceMonday =
    (day + 6) % 7

  const monday = new Date(
    Date.UTC(
      nowAest.getUTCFullYear(),
      nowAest.getUTCMonth(),
      nowAest.getUTCDate() -
        daysSinceMonday
    )
  )

  const year =
    monday.getUTCFullYear()

  const month =
    String(
      monday.getUTCMonth() + 1
    ).padStart(2, '0')

  const date =
    String(
      monday.getUTCDate()
    ).padStart(2, '0')

  return `${year}-${month}-${date}`
}

function getAttemptKey(
  attemptId: string
) {
  return `mind-sprint:attempt:${attemptId}`
}

function getClaimKey(
  attemptId: string
) {
  return `mind-sprint:attempt:${attemptId}:claimed`
}

export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  if (req.method !== 'POST') {
    return res.status(405).json({
      success: false,
      error: 'Method not allowed',
    })
  }

  /*
    This server-side safety check prevents
  prize entries from being created if the
  weekly prize draw is ever switched off.
  */
  
  if (!PRIZE_DRAW_LIVE) {
    return res.status(403).json({
      success: false,
      error:
        'The weekly prize draw is not currently live',
    })
  }

  try {
    const email =
      typeof req.body?.email === 'string'
        ? req.body.email
            .trim()
            .toLowerCase()
        : ''

    const attemptId =
      typeof req.body?.attemptId === 'string'
        ? req.body.attemptId.trim()
        : ''

    const emailLooksValid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        email
      )

    if (
      !email ||
      !emailLooksValid ||
      email.length > 254 ||
      !isSaneEmail(email)
    ) {
      return res.status(400).json({
        success: false,
        error:
          'A valid email address is required',
      })
    }

    if (
      !attemptId ||
      attemptId.length > 100
    ) {
      return res.status(400).json({
        success: false,
        error:
          'A valid challenge attempt is required',
      })
    }

    /*
      STEP 1:
      Load the challenge attempt that
      was created by /api/attempt.
    */
    const attemptValue =
      await redisCommand<string | null>([
        'GET',
        getAttemptKey(attemptId),
      ])

    if (!attemptValue) {
      return res.status(404).json({
        success: false,
        error:
          'Challenge attempt has expired or does not exist',
      })
    }

    let attempt: AttemptState

    try {
      attempt =
        JSON.parse(attemptValue)
    } catch {
      return res.status(500).json({
        success: false,
        error:
          'Challenge attempt could not be verified',
      })
    }

    /*
      STEP 2:
      The server must have recorded
      the entire challenge as completed.
    */
    if (!attempt.completed) {
      return res.status(403).json({
        success: false,
        error:
          'Challenge has not been completed',
      })
    }

    /*
      STEP 2a:
      Only a score of 8/10 or higher earns
      a prize entry. The score comes from
      the answers the server recorded for
      this attempt, never from the browser.
      Attempts started before scores were
      recorded have no correctCount and do
      not qualify.
    */
    const correctCount =
      typeof attempt.correctCount === 'number'
        ? attempt.correctCount
        : -1

    if (correctCount < MIN_ENTRY_SCORE) {
      return res.status(403).json({
        success: false,
        error:
          'A score of 8 out of 10 or higher is needed to claim a prize entry',
      })
    }

    const challenge =
      Number(attempt.challenge)

    if (
      !Number.isInteger(challenge) ||
      challenge < 1 ||
      challenge > MAX_CHALLENGE
    ) {
      return res.status(400).json({
        success: false,
        error:
          'Invalid completed challenge',
      })
    }

    /*
      STEP 2b:
      Reject challenges completed faster
      than a real player possibly could.
      Attempts created before these timing
      markers existed have no completedAt
      and are allowed, as before.
    */
    if (attempt.completedAt) {
      const durationMs =
        new Date(
          attempt.completedAt
        ).getTime() -
        new Date(
          attempt.startedAt
        ).getTime()

      const tooFast =
        !Number.isFinite(durationMs) ||
        durationMs < MIN_COMPLETION_MS ||
        (attempt.fastAnswerGaps || 0) >
          MAX_FAST_ANSWER_GAPS

      if (tooFast) {
        return res.status(403).json({
          success: false,
          error:
            'This challenge was completed too quickly to qualify for a prize entry',
        })
      }
    }

    /*
      STEP 2c:
      Limit how many different email
      addresses can claim entries from
      one network per day.
    */
    const emailAllowed =
      await allowEntryEmailForIp(
        redisCommand,
        getClientIp(req),
        email
      )

    if (!emailAllowed) {
      return res.status(429).json({
        success: false,
        error:
          'Too many different email addresses have entered from this network today. Please try again tomorrow.',
      })
    }

    /*
      STEP 3:
      Prevent one completed attempt from
      being claimed by multiple people.
    */
    const claimKey =
      getClaimKey(attemptId)

    const claimResult =
      await redisCommand<string | null>([
        'SET',
        claimKey,
        email,
        'NX',
        'EX',
        CLAIM_TTL_SECONDS,
      ])

    /*
      If this attempt was already claimed,
      check whether it was claimed by
      this same email address.
    */
    if (!claimResult) {
      const existingClaim =
        await redisCommand<string | null>([
          'GET',
          claimKey,
        ])

      if (
        existingClaim &&
        existingClaim !== email
      ) {
        return res.status(409).json({
          success: false,
          error:
            'This challenge completion has already been claimed',
        })
      }
    }

    const weekKey =
      getWeekKey()

    const weeklyEntriesKey =
      `mind-sprint:weekly-draw:${weekKey}:entries`

    const playerEntriesKey =
      `mind-sprint:weekly-draw:${weekKey}:player:${encodeURIComponent(
        email
      )}`

    /*
      One email + one challenge =
      one possible weekly entry.
    */
    const entryMember =
      JSON.stringify({
        email,
        challenge,
      })

    /*
      SADD automatically prevents
      duplicate challenge entries.
    */
    const added =
      Number(
        await redisCommand<number>([
          'SADD',
          weeklyEntriesKey,
          entryMember,
        ])
      )

    await redisCommand([
      'SADD',
      playerEntriesKey,
      String(challenge),
    ])

    const entriesThisWeek =
      Number(
        await redisCommand<number>([
          'SCARD',
          playerEntriesKey,
        ])
      )

    /*
      Every successful prize entry joins the
      "Mind Sprint Players" email list. The
      entry form shows a notice saying so.
      A problem with AWeber must never stop
      or fail the prize entry, so any error
      is only logged.
    */
    try {
      const subscribeResult =
        await subscribeToMindSprintPlayers(
          email,
          {
            consentVersion:
              ENTRY_CONSENT_VERSION,
            consentText:
              ENTRY_CONSENT_TEXT,
            source:
              'Mind Sprint prize draw entry',
          }
        )

      if (!subscribeResult.ok) {
        console.error(
          'Mind Sprint entry list signup failed (entry still saved):',
          subscribeResult.error
        )
      }
    } catch (subscribeError) {
      console.error(
        'Mind Sprint entry list signup error (entry still saved):',
        subscribeError
      )
    }

    return res.status(200).json({
      success: true,

      /*
        awarded true:
        this challenge just created
        a new weekly entry.

        awarded false:
        this player already had an
        entry for this challenge.
      */
      awarded: added === 1,

      challenge,

      entriesThisWeek,
    })
  } catch (error) {
    console.error(
      'Mind Sprint entry error:',
      error
    )

    return res.status(500).json({
      success: false,
      error:
        'Unable to record prize entry',
    })
  }
}
