import type { NextApiRequest, NextApiResponse } from 'next'
import {
  OPTIONAL_CONSENT_TEXT,
  OPTIONAL_CONSENT_VERSION,
  subscribeToMindSprintPlayers,
} from '../../lib/aweber'

/*
  Kept for compatibility. The prize entry form no longer calls this:
  /api/entry now adds every successful prize entrant to the
  "Mind Sprint Players" list on the server.
*/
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

  try {
    const email =
      typeof req.body?.email === 'string'
        ? req.body.email.trim().toLowerCase()
        : ''

    const marketingConsent =
      req.body?.marketingConsent === true

    const emailLooksValid =
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!email || !emailLooksValid || email.length > 254) {
      return res.status(400).json({
        success: false,
        error: 'Please enter a valid email address',
      })
    }

    if (!marketingConsent) {
      return res.status(400).json({
        success: false,
        error:
          'Marketing consent is required before subscribing to marketing emails',
      })
    }

    const result = await subscribeToMindSprintPlayers(email, {
      consentVersion: OPTIONAL_CONSENT_VERSION,
      consentText: OPTIONAL_CONSENT_TEXT,
      source: 'Mind Sprint challenge results',
    })

    if (!result.ok) {
      return res.status(502).json({
        success: false,
        error: result.error || 'Unable to add subscriber',
      })
    }

    return res.status(200).json({
      success: true,
    })
  } catch (error: any) {
    console.error('Mind Sprint subscribe error:', error)

    return res.status(500).json({
      success: false,
      error: error?.message || 'Something went wrong',
    })
  }
}
