// Fast, stateless answer check that runs on Vercel's Edge network,
// close to the player, so the answer colour appears sooner.
// Same result as /api/attempt with action 'check': it never touches
// Redis and never records progress, so it can't create or help a
// prize entry. The correct answer is only returned for the one
// question the player has just answered.
import {
  gradeAnswer,
  parseServedAt,
} from '../../lib/questions'

export const config = {
  runtime: 'edge',
}

function json(
  body: Record<string, unknown>,
  status = 200
) {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'content-type': 'application/json',
      'cache-control': 'no-store',
    },
  })
}

export default async function handler(
  req: Request
) {
  if (req.method !== 'POST') {
    return json(
      {
        success: false,
        error: 'Method not allowed',
      },
      405
    )
  }

  try {
    const body = await req
      .json()
      .catch(() => ({} as any))

    const grading = gradeAnswer(
      Number(body?.challenge),
      Number(body?.question),
      typeof body?.answer === 'string'
        ? body.answer
        : '',
      parseServedAt(body?.servedAt) ||
        new Date()
    )

    if (!grading) {
      return json(
        {
          success: false,
          error: 'Invalid answer',
        },
        400
      )
    }

    return json({
      success: true,
      ...grading,
    })
  } catch (error) {
    return json(
      {
        success: false,
        error: 'Unable to check answer',
      },
      500
    )
  }
}
