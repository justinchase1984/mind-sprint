import Head from 'next/head'
import { useRouter } from 'next/router'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import type { GetServerSideProps } from 'next'
import { getStreaks, saveStreaks } from '../../lib/streak'
// Type-only import: lib/questions itself is only used inside
// getServerSideProps, so answers never reach the browser bundle.
import type {
  PublicChallengeSets,
  PublicPuzzle,
} from '../../lib/questions'

const PRIZE_DRAW_LIVE = true
const TOTAL_CHALLENGES = 9

type PuzzlePageProps = {
  publicSets: PublicChallengeSets
  servedAt: number
}

type AnswerGrading = {
  correct: boolean
  correctAnswer: string
  fact: string | null
}

export default function PuzzlePage({
  publicSets,
  servedAt,
}: PuzzlePageProps) {
  const router = useRouter()
  const { query } = router

  const challengeIndex = (() => {
    const q = query.challenge as string | undefined

    if (q && !isNaN(+q)) {
      return +q
    }

    if (typeof window !== 'undefined') {
      return parseInt(
        localStorage.getItem('unlockedChallenge') || '1',
        10
      )
    }

    return 1
  })()

  const puzzles: PublicPuzzle[] =
    publicSets?.[challengeIndex] || []

  const idNum = parseInt(
    (query.id as string) || '1',
    10
  )

  const puzzle = puzzles[idNum - 1]

  const total = puzzles.length
  const isResults = idNum > total

  const [selected, setSelected] =
    useState<string | null>(null)

  const [locked, setLocked] =
    useState(false)

  const [answerProcessed, setAnswerProcessed] =
    useState(false)

  // Filled in from the server only after
  // the player has answered this question.
  const [correctAnswer, setCorrectAnswer] =
    useState<string | null>(null)

  const [isCorrect, setIsCorrect] =
    useState<boolean | null>(null)

  const [fact, setFact] =
    useState<string | null>(null)

  const [autoAdvance, setAutoAdvance] =
    useState(false)

  // True while the player has just
  // answered this question here, so the
  // Continue button does not flash while
  // the answer is still being saved.
  const [answeredHere, setAnsweredHere] =
    useState(false)

  // Identifies the question currently on
  // screen, so a late result from an
  // earlier question cannot change it.
  // When the player tapped their answer, and when its
  // colour first appeared, so the next question comes
  // about 1 second after the tap.
  const answeredAt = useRef<number | null>(null)
  const colourShownAt = useRef<number | null>(null)

  const questionOnScreen = useRef('')
  questionOnScreen.current =
    `${challengeIndex}:${idNum}`

  const [hasJoined, setHasJoined] =
    useState(false)

  const [email, setEmail] =
    useState('')

  const [isJoining, setIsJoining] =
    useState(false)

  const [joinError, setJoinError] =
    useState('')

  const [marketingConsent, setMarketingConsent] =
    useState(false)

  const [marketingNotice, setMarketingNotice] =
    useState('')

  const [entriesThisWeek, setEntriesThisWeek] =
    useState<number | null>(null)

  const [resultScore, setResultScore] =
    useState<number | null>(null)

  useEffect(() => {
    const savedEmail =
      localStorage.getItem('mindSprintEmail')

    if (savedEmail) {
      setHasJoined(true)
    } else {
      setHasJoined(false)
    }
  }, [])

  useEffect(() => {
    if (idNum !== 1) {
      return
    }

    const resetRequested =
      query.reset === '1'

    const firstQuestionKey =
      `challenge${challengeIndex}_q1`

    const firstQuestionAnswered =
      sessionStorage.getItem(
        firstQuestionKey
      )

    if (
      !resetRequested &&
      firstQuestionAnswered
    ) {
      return
    }

    sessionStorage.setItem(
      'dailyCorrect',
      '0'
    )

    puzzles.forEach((_p, idx) =>
      sessionStorage.removeItem(
        `challenge${challengeIndex}_q${idx + 1}`
      )
    )

    sessionStorage.removeItem(
      `mindSprintAttempt:${challengeIndex}`
    )

    if (resetRequested) {
      router.replace(
        `/puzzle/1?challenge=${challengeIndex}`,
        undefined,
        { shallow: true }
      )
    }
  }, [
    idNum,
    challengeIndex,
    puzzles,
    query.reset,
    router,
  ])

  useEffect(() => {
    const key =
      `challenge${challengeIndex}_q${idNum}`

    const savedAnswer =
      sessionStorage.getItem(key)

    setAutoAdvance(false)
    setAnsweredHere(false)
    setCorrectAnswer(null)
    setIsCorrect(null)
    setFact(null)

    if (!savedAnswer) {
      setSelected(null)
      setLocked(false)
      setAnswerProcessed(false)
      return
    }

    if (
      savedAnswer === '1' &&
      puzzle
    ) {
      // Old saved format: answered correctly.
      setSelected(null)
      setIsCorrect(true)
      setLocked(true)
      setAnswerProcessed(true)
      return
    }

    try {
      const parsed =
        JSON.parse(savedAnswer)

      if (
        parsed &&
        typeof parsed.answer ===
          'string'
      ) {
        setSelected(parsed.answer)
        setIsCorrect(
          typeof parsed.isCorrect ===
            'boolean'
            ? parsed.isCorrect
            : null
        )
        setCorrectAnswer(
          typeof parsed.correctAnswer ===
            'string'
            ? parsed.correctAnswer
            : null
        )
        setFact(
          typeof parsed.fact ===
            'string'
            ? parsed.fact
            : null
        )
        setLocked(true)
        setAnswerProcessed(true)
        return
      }
    } catch (error) {
      console.error(
        'Unable to restore saved answer:',
        error
      )
    }

    setSelected(null)
    setLocked(false)
    setAnswerProcessed(false)
  }, [
    idNum,
    challengeIndex,
    puzzle,
  ])

  useEffect(() => {
    if (
      !answerProcessed ||
      !autoAdvance
    ) {
      return
    }

    // Aim for about 1 second from the tap to the next
    // question, but keep the colour on screen for at
    // least 500 ms if saving the answer was slow.
    const now = Date.now()
    const sinceTap =
      answeredAt.current === null
        ? 0
        : now - answeredAt.current
    const sinceColour =
      colourShownAt.current === null
        ? 0
        : now - colourShownAt.current
    const wait = Math.max(
      0,
      1000 - sinceTap,
      500 - sinceColour
    )

    const timer = window.setTimeout(() => {
      router.push(
        `/puzzle/${idNum + 1}?challenge=${challengeIndex}`
      )
    }, wait)

    return () => {
      window.clearTimeout(timer)
    }
  }, [
    answerProcessed,
    autoAdvance,
    idNum,
    challengeIndex,
    router,
  ])

  useEffect(() => {
    if (!isResults) {
      setResultScore(null)
      return
    }

    const score =
      parseInt(
        sessionStorage.getItem(
          'dailyCorrect'
        ) || '0',
        10
      )

    setResultScore(score)

    const passed =
      score >= 8

    if (
      passed &&
      challengeIndex <
        TOTAL_CHALLENGES
    ) {
      localStorage.setItem(
        'unlockedChallenge',
        String(
          challengeIndex + 1
        )
      )
    }
  }, [
    isResults,
    challengeIndex,
  ])

  useEffect(() => {
    if (!PRIZE_DRAW_LIVE) return
    if (!isResults) return

    const savedEmail =
      localStorage.getItem('mindSprintEmail')

    if (!savedEmail) return

    // Only a score of 8/10 or higher earns a prize entry.
    const score = parseInt(
      sessionStorage.getItem(
        'dailyCorrect'
      ) || '0',
      10
    )

    if (!(score >= 8)) return

    claimPrizeEntry(savedEmail)
  }, [isResults, challengeIndex])

  function afterAnswer(
    isCorrect: boolean,
    answer: string,
    grading: AnswerGrading | null
  ) {
    const key =
      `challenge${challengeIndex}_q${idNum}`

    const already =
      sessionStorage.getItem(key)

    if (already) {
      return
    }

    let { current, max } =
      getStreaks()

    if (isCorrect) {
      current += 1
    } else {
      current = 0
    }

    if (current > max) {
      max = current
    }

    saveStreaks(current, max)

    let cnt = parseInt(
      sessionStorage.getItem(
        'dailyCorrect'
      ) || '0',
      10
    )

    if (isCorrect) {
      cnt += 1
    }

    sessionStorage.setItem(
      key,
      JSON.stringify({
        answer,
        isCorrect,
        correctAnswer:
          grading?.correctAnswer ?? null,
        fact: grading?.fact ?? null,
      })
    )

    sessionStorage.setItem(
      'dailyCorrect',
      cnt.toString()
    )
  }

  // Start the challenge attempt while the
  // player is reading the question, so a
  // click doesn't have to wait for it.
  const pendingAttempt =
    useRef<Promise<string | null> | null>(
      null
    )

  useEffect(() => {
    if (isResults || !router.isReady) {
      return
    }

    const storageKey =
      `mindSprintAttempt:${challengeIndex}`

    if (sessionStorage.getItem(storageKey)) {
      return
    }

    if (!pendingAttempt.current) {
      pendingAttempt.current =
        getOrStartAttempt().finally(() => {
          pendingAttempt.current = null
        })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [challengeIndex, isResults, router.isReady])

  async function getOrStartAttempt():
    Promise<string | null> {
    const storageKey =
      `mindSprintAttempt:${challengeIndex}`

    const existingAttempt =
      sessionStorage.getItem(
        storageKey
      )

    if (existingAttempt) {
      return existingAttempt
    }

    if (pendingAttempt.current) {
      return pendingAttempt.current
    }

    try {
      const res = await fetch(
        '/api/attempt',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            action: 'start',
            challenge:
              challengeIndex,
          }),
        }
      )

      const data = await res
        .json()
        .catch(() => ({
          success: false,
        }))

      if (
        !data.success ||
        !data.attemptId
      ) {
        console.error(
          'Unable to start challenge attempt:',
          data
        )

        return null
      }

      sessionStorage.setItem(
        storageKey,
        data.attemptId
      )

      return data.attemptId
    } catch (error) {
      console.error(
        'Unable to start challenge attempt:',
        error
      )

      return null
    }
  }

  function readGrading(
    data: any
  ): AnswerGrading | null {
    if (
      data &&
      typeof data.correct ===
        'boolean' &&
      typeof data.correctAnswer ===
        'string'
    ) {
      return {
        correct: data.correct,
        correctAnswer:
          data.correctAnswer,
        fact:
          typeof data.fact ===
          'string'
            ? data.fact
            : null,
      }
    }

    return null
  }

  // Fallback: ask the server to check the
  // answer without an attempt (never counts
  // towards a prize entry).
  async function checkAnswer(
    answer: string
  ): Promise<AnswerGrading | null> {
    try {
      const res = await fetch(
        '/api/check',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            action: 'check',
            challenge:
              challengeIndex,
            question: idNum,
            answer,
            servedAt,
          }),
        }
      )

      const data = await res
        .json()
        .catch(() => null)

      const quick = readGrading(data)

      if (quick) {
        return quick
      }
    } catch (error) {
      console.error(
        'Unable to check answer:',
        error
      )
    }

    // If the quick check is unavailable,
    // use the original check instead.
    try {
      const res = await fetch(
        '/api/attempt',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            action: 'check',
            challenge:
              challengeIndex,
            question: idNum,
            answer,
            servedAt,
          }),
        }
      )

      const data = await res
        .json()
        .catch(() => null)

      return readGrading(data)
    } catch (error) {
      console.error(
        'Unable to check answer:',
        error
      )

      return null
    }
  }

  async function recordAttemptAnswer(
    answer: string
  ): Promise<AnswerGrading | null> {
    const attemptId =
      await getOrStartAttempt()

    if (!attemptId) {
      return checkAnswer(answer)
    }

    try {
      const res = await fetch(
        '/api/attempt',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            action: 'answer',
            attemptId,
            question: idNum,
            answer,
            servedAt,
          }),
        }
      )

      const data = await res
        .json()
        .catch(() => ({
          success: false,
        }))

      if (!data.success) {
        console.error(
          'Unable to record challenge answer:',
          data
        )
      }

      return (
        readGrading(data) ||
        (await checkAnswer(answer))
      )
    } catch (error) {
      console.error(
        'Unable to record challenge answer:',
        error
      )

      return checkAnswer(answer)
    }
  }

  async function handleAnswer(
    answer: string
  ) {
    if (locked || !puzzle) {
      return
    }

    setSelected(answer)
    setLocked(true)
    setAnsweredHere(true)
    answeredAt.current = Date.now()
    colourShownAt.current = null

    // Ask for the result straight away,
    // while the answer is also recorded.
    // This only shows the colour sooner.
    const askedFor =
      `${challengeIndex}:${idNum}`

    const quickGrading = checkAnswer(answer)
      .then((quick) => {
        if (
          quick &&
          questionOnScreen.current === askedFor
        ) {
          setIsCorrect(quick.correct)
          setCorrectAnswer(quick.correctAnswer)
          setFact(quick.fact)
          if (colourShownAt.current === null) {
            colourShownAt.current = Date.now()
          }
          setAnswerProcessed(true)
        }
        return quick
      })
      .catch(() => null)

    const recorded =
      await recordAttemptAnswer(
        answer
      )

    const grading =
      recorded || (await quickGrading)

    const correct =
      grading?.correct === true

    setIsCorrect(
      grading ? correct : null
    )
    setCorrectAnswer(
      grading?.correctAnswer ?? null
    )
    setFact(grading?.fact ?? null)

    afterAnswer(
      correct,
      answer,
      grading
    )

    if (colourShownAt.current === null) {
      colourShownAt.current = Date.now()
    }
    setAnswerProcessed(true)
    // Move on only after the answer has
    // been recorded, so the next answer
    // is not sent out of order.
    setAutoAdvance(true)
  }

  async function claimPrizeEntry(
    emailAddress: string
  ): Promise<boolean> {
    if (!PRIZE_DRAW_LIVE) {
      return false
    }

    const attemptId =
      sessionStorage.getItem(
        `mindSprintAttempt:${challengeIndex}`
      )

    if (!attemptId) {
      console.error(
        'No completed challenge attempt was found'
      )

      return false
    }

    try {
      const res = await fetch(
        '/api/entry',
        {
          method: 'POST',
          headers: {
            'Content-Type':
              'application/json',
          },
          body: JSON.stringify({
            email: emailAddress,
            attemptId,
          }),
        }
      )

      const data = await res
        .json()
        .catch(() => ({
          success: false,
        }))

      if (data.success) {
        setEntriesThisWeek(
          data.entriesThisWeek
        )

        return true
      }

      console.error(
        'Prize entry error:',
        data
      )

      return false
    } catch (error) {
      console.error(
        'Prize entry error:',
        error
      )

      return false
    }
  }

  async function handleSubmit() {
    if (isJoining) return

    if (!PRIZE_DRAW_LIVE) {
      setJoinError(
        'The weekly prize draw is not live yet.'
      )

      return
    }

    const cleanEmail =
      email.trim().toLowerCase()

    const validEmail =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        cleanEmail
      )

    if (!validEmail) {
      setJoinError(
        'Please enter a valid email address.'
      )

      return
    }

    setIsJoining(true)
    setJoinError('')
    setMarketingNotice('')

    try {
      const entryRecorded =
        await claimPrizeEntry(
          cleanEmail
        )

      if (!entryRecorded) {
        setJoinError(
          'We couldn’t record your prize entry. Please try again.'
        )

        return
      }

      localStorage.setItem(
        'joined',
        'true'
      )

      localStorage.setItem(
        'mindSprintEmail',
        cleanEmail
      )

      setHasJoined(true)
      setEmail('')

      if (marketingConsent) {
        try {
          const subscribeRes =
            await fetch(
              '/api/subscribe',
              {
                method: 'POST',
                headers: {
                  'Content-Type':
                    'application/json',
                },
                body: JSON.stringify({
                  email:
                    cleanEmail,
                  marketingConsent:
                    true,
                }),
              }
            )

          const subscribeData =
            await subscribeRes
              .json()
              .catch(() => ({
                success: false,
              }))

          if (
            subscribeData.success
          ) {
            localStorage.setItem(
              'mindSprintMarketingConsent',
              'true'
            )
          } else {
            console.error(
              'Marketing signup error:',
              subscribeData
            )

            setMarketingNotice(
              'Your prize entry is saved, but email updates could not be enabled.'
            )
          }
        } catch (error) {
          console.error(
            'Marketing signup error:',
            error
          )

          setMarketingNotice(
            'Your prize entry is saved, but email updates could not be enabled.'
          )
        }
      }

      setMarketingConsent(false)
    } catch (error) {
      console.error(
        'Entry error:',
        error
      )

      setJoinError(
        'We couldn’t complete your entry. Please try again.'
      )
    } finally {
      setIsJoining(false)
    }
  }

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        background: '#fff',
        minHeight: '100vh',
        paddingTop: '1rem',
        paddingBottom: '2rem',
      }}
    >
      <Head>
        <title>
          {isResults
            ? `Results | Challenge ${challengeIndex}`
            : `Challenge ${challengeIndex} – Puzzle ${idNum}`}
        </title>

        <meta
          name="robots"
          content="noindex, follow"
        />
      </Head>

      <main
        style={{
          width: '100%',
          maxWidth: 800,
          padding: '1rem',
          textAlign: 'center',
        }}
      >
        {isResults ? (
          <>
            {resultScore === null ? (
              <p>
                Loading results...
              </p>
            ) : (
              <>
                {(() => {
                  const score =
                    resultScore

                  let label =
                    '😅 Needs Work'

                  if (score >= 9) {
                    label =
                      '🧠 Genius'
                  } else if (
                    score >= 7
                  ) {
                    label =
                      '🔥 Strong'
                  } else if (
                    score >= 5
                  ) {
                    label =
                      '👍 Solid'
                  }

                  const passed =
                    score >= 8

                  const nextHref =
                    passed &&
                    challengeIndex >=
                      TOTAL_CHALLENGES
                      ? '/results'
                      : passed
                      ? `/puzzle/1?challenge=${challengeIndex + 1}`
                      : `/puzzle/1?challenge=${challengeIndex}&reset=1`

                  const nextLabel =
                    passed &&
                    challengeIndex >=
                      TOTAL_CHALLENGES
                      ? 'Finish →'
                      : passed
                      ? 'Continue →'
                      : 'Try Again'

                  return (
                    <>
                      <h1>
                        🎯 Challenge Complete
                      </h1>

                      <p
                        style={{
                          fontSize: 20,
                        }}
                      >
                        You scored{' '}
                        <strong>
                          {score}/{total}
                        </strong>
                      </p>

                      <p
                        style={{
                          fontSize: 18,
                        }}
                      >
                        {label}
                      </p>

                      <div
                        style={{
                          marginTop:
                            '1rem',
                        }}
                      >
                        <Link
                          href={nextHref}
                        >
                          <button>
                            {nextLabel}
                          </button>
                        </Link>
                      </div>
                    </>
                  )
                })()}
              </>
            )}

            {!PRIZE_DRAW_LIVE ? (
              <div
                style={{
                  marginTop: '2rem',
                  maxWidth: 400,
                  marginInline: 'auto',
                }}
              >
                <p
                  style={{
                    marginBottom: 5,
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  🎁 Weekly Prize Draw
                </p>

                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 10,
                    color: '#666',
                    fontSize: 14,
                  }}
                >
                  Weekly Prize Draw — score 8 out of 10 or higher on different challenges to earn up to 9 entries each week.
                </p>

                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 0,
                    fontSize: 12,
                    color: '#777',
                  }}
                >
                  18+ ·{' '}
                  <Link
                    href="/weekly-prize-draw-terms"
                    legacyBehavior
                  >
                    <a
                      style={{
                        color: '#666',
                        textDecoration:
                          'underline',
                      }}
                    >
                      Prize Draw Terms
                    </a>
                  </Link>
                </p>
              </div>
            ) : resultScore === null ? null
            : !(resultScore >= 8) ? (
              <div
                style={{
                  marginTop: '2rem',
                  maxWidth: 400,
                  marginInline: 'auto',
                }}
              >
                <p
                  style={{
                    marginBottom: 5,
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  🎁 Weekly Prize Draw
                </p>

                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 10,
                    color: '#666',
                    fontSize: 14,
                  }}
                >
                  Score 8 out of 10 or higher to claim a prize entry for this challenge.
                </p>

                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 0,
                    fontSize: 12,
                    color: '#777',
                  }}
                >
                  18+ ·{' '}
                  <Link
                    href="/weekly-prize-draw-terms"
                    legacyBehavior
                  >
                    <a
                      style={{
                        color: '#666',
                        textDecoration:
                          'underline',
                      }}
                    >
                      Prize Draw Terms
                    </a>
                  </Link>
                </p>
              </div>
            ) : !hasJoined ? (
              <div
                style={{
                  marginTop: '2rem',
                  maxWidth: 400,
                  marginInline: 'auto',
                }}
              >
                <p
                  style={{
                    marginBottom: 5,
                    fontSize: 17,
                    fontWeight: 600,
                  }}
                >
                  🎁 Weekly Prize Draw
                </p>

                <p
                  style={{
                    marginTop: 0,
                    marginBottom: 14,
                    color: '#666',
                    fontSize: 14,
                  }}
                >
                  Enter your email to claim this challenge entry.
                </p>

                <form
                  onSubmit={(e) => {
                    e.preventDefault()
                    handleSubmit()
                  }}
                >
                  <input
                    type="email"
                    placeholder="Enter your email"
                    value={email}
                    disabled={
                      isJoining
                    }
                    autoComplete="email"
                    onChange={(e) => {
                      setEmail(
                        e.target.value
                      )

                      if (
                        joinError
                      ) {
                        setJoinError(
                          ''
                        )
                      }
                    }}
                    style={{
                      width: '100%',
                      padding: '12px',
                      borderRadius: 6,
                      border:
                        '1px solid #ccc',
                      boxSizing:
                        'border-box',
                    }}
                  />

                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 8,
                      textAlign: 'left',
                      marginTop: 12,
                      fontSize: 13,
                      color: '#555',
                      cursor: 'pointer',
                    }}
                  >
                    <input
                      type="checkbox"
                      checked={
                        marketingConsent
                      }
                      disabled={
                        isJoining
                      }
                      onChange={(e) =>
                        setMarketingConsent(
                          e.target.checked
                        )
                      }
                    />

                    <span>
                      Send me weekly prize draw reminders & new Mind Sprint challenges (optional)
                    </span>
                  </label>

                  <button
                    type="submit"
                    disabled={
                      isJoining
                    }
                    style={{
                      width: '100%',
                      marginTop: 14,
                      padding: '12px',
                      background:
                        '#111',
                      color: '#fff',
                      border: 'none',
                      borderRadius: 6,
                      cursor:
                        isJoining
                          ? 'default'
                          : 'pointer',
                      opacity:
                        isJoining
                          ? 0.7
                          : 1,
                    }}
                  >
                    {isJoining
                      ? 'Claiming...'
                      : 'Claim Entry'}
                  </button>
                </form>

                <p
                  style={{
                    marginTop: 10,
                    marginBottom: 0,
                    fontSize: 12,
                    color: '#777',
                  }}
                >
                  18+ ·{' '}
                  <Link
                    href="/weekly-prize-draw-terms"
                    legacyBehavior
                  >
                    <a
                      style={{
                        color: '#666',
                        textDecoration:
                          'underline',
                      }}
                    >
                      Prize Draw Terms
                    </a>
                  </Link>
                  {' · '}
                  <Link
                    href="/privacy"
                    legacyBehavior
                  >
                    <a
                      style={{
                        color: '#666',
                        textDecoration:
                          'underline',
                      }}
                    >
                      Privacy
                    </a>
                  </Link>
                </p>

                {joinError && (
                  <p
                    role="alert"
                    style={{
                      marginTop: 10,
                      marginBottom: 0,
                      fontSize: 14,
                      color:
                        '#b00020',
                    }}
                  >
                    {joinError}
                  </p>
                )}
              </div>
            ) : (
              <div
                style={{
                  marginTop:
                    '2rem',
                }}
              >
                <p
                  role="status"
                  style={{
                    color: '#555',
                    marginBottom: 8,
                  }}
                >
                  🎯 You're entered in
                  the weekly draw —
                  keep playing to earn
                  more entries
                </p>

                {entriesThisWeek !==
                  null && (
                  <p
                    style={{
                      marginTop: 0,
                      fontWeight: 600,
                    }}
                  >
                    🎟️ You have{' '}
                    <strong>
                      {
                        entriesThisWeek
                      }
                    </strong>{' '}
                    {entriesThisWeek ===
                    1
                      ? 'entry'
                      : 'entries'}{' '}
                    in this
                    week&apos;s draw
                  </p>
                )}

                {marketingNotice && (
                  <p
                    style={{
                      marginTop: 10,
                      fontSize: 14,
                      color:
                        '#b00020',
                    }}
                  >
                    {marketingNotice}
                  </p>
                )}
              </div>
            )}
          </>
        ) : (
          <>
            <h2>
              Challenge{' '}
              {challengeIndex}
            </h2>

            <div
              style={{
                marginBottom:
                  '1rem',
              }}
            >
              <div
                style={{
                  fontSize: 14,
                  marginBottom: 4,
                }}
              >
                Question {idNum} of{' '}
                {total}
              </div>

              <div
                style={{
                  height: 8,
                  background: '#eee',
                  borderRadius: 4,
                  overflow: 'hidden',
                }}
              >
                <div
                  style={{
                    width: `${
                      (idNum /
                        total) *
                      100
                    }%`,
                    background:
                      '#4caf50',
                    height: '100%',
                  }}
                />
              </div>
            </div>

            <p>
              {puzzle?.question}
            </p>

            {puzzle?.options.map(
              (opt) => (
                <button
                  key={opt}
                  onClick={() =>
                    handleAnswer(
                      opt
                    )
                  }
                  style={{
                    display:
                      'block',
                    margin:
                      '10px auto',
                    padding:
                      '12px 16px',
                    width: '85%',
                    borderRadius: 8,
                    border:
                      '1px solid #ddd',
                    fontSize: 16,
                    cursor: locked
                      ? 'default'
                      : 'pointer',
                    background:
                      answerProcessed &&
                      locked &&
                      opt ===
                        correctAnswer
                        ? '#4caf50'
                        : answerProcessed &&
                          locked &&
                          isCorrect ===
                            false &&
                          opt ===
                            selected
                        ? '#f44336'
                        : '#fff',
                    color:
                      answerProcessed &&
                      locked &&
                      (opt ===
                        correctAnswer ||
                        (isCorrect ===
                          false &&
                          opt ===
                            selected))
                        ? '#fff'
                        : '#000',
                  }}
                >
                  {opt}
                </button>
              )
            )}

            {locked && (
              <p
                style={{
                  marginTop: 10,
                  fontWeight: 500,
                }}
              >
                {isCorrect === null
                  ? answerProcessed
                    ? 'We couldn’t check that answer right now.'
                    : null
                  : isCorrect
                  ? 'Correct ✅'
                  : 'Incorrect ❌'}
              </p>
            )}

            {answerProcessed &&
              fact && (
                <p
                  style={{
                    fontStyle:
                      'italic',
                    marginTop:
                      '1rem',
                    color: '#555',
                  }}
                >
                  {fact}
                </p>
              )}

            {answerProcessed &&
              !autoAdvance &&
              !answeredHere && (
                <button
                  onClick={() =>
                    router.push(
                      `/puzzle/${idNum + 1}?challenge=${challengeIndex}`
                    )
                  }
                  style={{
                    marginTop: '1rem',
                    padding:
                      '12px 18px',
                    borderRadius: 8,
                    border: 'none',
                    background: '#111',
                    color: '#fff',
                    fontSize: 16,
                    cursor: 'pointer',
                  }}
                >
                  {idNum >= total
                    ? 'See Results →'
                    : 'Continue →'}
                </button>
              )}
          </>
        )}
      </main>
    </div>
  )
}

/*
  Today's questions and options are sent
  from the server WITHOUT the answers.
  Answers are checked by /api/attempt.
*/
export const getServerSideProps: GetServerSideProps<
  PuzzlePageProps
> = async () => {
  const { getPublicChallengeSets } =
    await import('../../lib/questions')

  const now = new Date()

  return {
    props: {
      publicSets:
        getPublicChallengeSets(now),
      servedAt: now.getTime(),
    },
  }
}
