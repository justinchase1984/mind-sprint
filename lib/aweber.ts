// Shared AWeber subscription logic for Mind Sprint.
// Used by /api/entry (every successful prize entry) and /api/subscribe.

export const AWEBER_LIST_NAME = 'Mind Sprint Players'

const ACCESS_TOKEN_KEY = 'aweber:access_token'
const REFRESH_TOKEN_KEY = 'aweber:refresh_token'
const EXPIRES_AT_KEY = 'aweber:expires_at'

// Notice shown under the email field on the prize entry form
// from 1 January 2027. Entering the draw adds the player to the list.
export const ENTRY_CONSENT_VERSION = '2027-01-01-entry-notice'

export const ENTRY_CONSENT_TEXT =
  "By entering, you'll get Mind Sprint emails. Unsubscribe anytime."

// Earlier optional checkbox on the prize entry form.
export const OPTIONAL_CONSENT_VERSION = '2026-09-22-v3'

export const OPTIONAL_CONSENT_TEXT =
  'Send me weekly prize draw reminders & new Mind Sprint challenges (optional)'

// Give up on AWeber after this long so a slow AWeber never holds up an entry.
const AWEBER_TIMEOUT_MS = 8000

type TokenState = {
  accessToken: string
  refreshToken: string
  expiresAt: number
}

export type SubscribeResult = {
  ok: boolean
  status: 'subscribed' | 'already-subscribed' | 'failed'
  error?: string
}

export function getConsentKey(email: string) {
  return `mind-sprint:marketing-consent:${encodeURIComponent(
    email
  )}`
}

export async function redisCommand<T = any>(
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
    throw new Error(data.error || 'Redis request failed')
  }

  return data.result
}

async function redisGet(key: string): Promise<string | null> {
  return redisCommand<string | null>(['GET', key])
}

async function redisSet(key: string, value: string): Promise<void> {
  await redisCommand(['SET', key, value])
}

async function loadTokens(): Promise<TokenState> {
  let accessToken = await redisGet(ACCESS_TOKEN_KEY)
  let refreshToken = await redisGet(REFRESH_TOKEN_KEY)
  const storedExpiresAt = await redisGet(EXPIRES_AT_KEY)

  if (!accessToken) {
    accessToken = process.env.AWEBER_ACCESS_TOKEN || null

    if (accessToken) {
      await redisSet(ACCESS_TOKEN_KEY, accessToken)
    }
  }

  if (!refreshToken) {
    refreshToken = process.env.AWEBER_REFRESH_TOKEN || null

    if (refreshToken) {
      await redisSet(REFRESH_TOKEN_KEY, refreshToken)
    }
  }

  if (!accessToken) {
    throw new Error('AWeber access token is missing')
  }

  if (!refreshToken) {
    throw new Error('AWeber refresh token is missing')
  }

  return {
    accessToken,
    refreshToken,
    expiresAt: storedExpiresAt ? Number(storedExpiresAt) : 0,
  }
}

async function refreshAWeberToken(
  refreshToken: string
): Promise<TokenState> {
  const clientId = process.env.AWEBER_CLIENT_ID
  const clientSecret = process.env.AWEBER_CLIENT_SECRET

  if (!clientId || !clientSecret) {
    throw new Error('AWeber client credentials are missing')
  }

  const basicAuth = Buffer.from(
    `${clientId}:${clientSecret}`
  ).toString('base64')

  const response = await fetch(
    'https://auth.aweber.com/oauth2/token',
    {
      method: 'POST',
      headers: {
        Authorization: `Basic ${basicAuth}`,
        'Content-Type': 'application/x-www-form-urlencoded',
      },
      body: new URLSearchParams({
        grant_type: 'refresh_token',
        refresh_token: refreshToken,
      }).toString(),
      signal: AbortSignal.timeout(AWEBER_TIMEOUT_MS),
    }
  )

  const data = await response.json()

  if (!response.ok || !data.access_token) {
    console.error('AWeber token refresh failed:', data)

    throw new Error('AWeber token refresh failed')
  }

  const newAccessToken = data.access_token
  const newRefreshToken = data.refresh_token || refreshToken
  const expiresInSeconds = Number(data.expires_in || 3600)
  const expiresAt = Date.now() + expiresInSeconds * 1000

  await Promise.all([
    redisSet(ACCESS_TOKEN_KEY, newAccessToken),
    redisSet(REFRESH_TOKEN_KEY, newRefreshToken),
    redisSet(EXPIRES_AT_KEY, String(expiresAt)),
  ])

  return {
    accessToken: newAccessToken,
    refreshToken: newRefreshToken,
    expiresAt,
  }
}

async function safeJson(response: Response): Promise<any> {
  const text = await response.text()

  if (!text) {
    return null
  }

  try {
    return JSON.parse(text)
  } catch {
    return text
  }
}

function looksAlreadySubscribed(status: number, data: any) {
  if (status !== 400 && status !== 409) {
    return false
  }

  const text =
    typeof data === 'string' ? data : JSON.stringify(data || '')

  return /already\s+(a\s+)?subscribed|already\s+exists|already\s+on\s+(the|this)\s+list/i.test(
    text
  )
}

type ConsentRecord = {
  email: string
  consent: boolean
  consentedAt: string
  consentVersion: string
  consentText: string
  source: string
  aweberSubscribedAt: string | null
  alreadyOnList?: boolean
}

async function readConsentRecord(
  email: string
): Promise<ConsentRecord | null> {
  try {
    const value = await redisGet(getConsentKey(email))

    if (!value) return null

    return JSON.parse(value)
  } catch {
    return null
  }
}

async function addToAWeberList(
  email: string
): Promise<{ ok: boolean; already: boolean; error?: string }> {
  let tokens = await loadTokens()

  if (
    tokens.expiresAt > 0 &&
    Date.now() >= tokens.expiresAt - 60000
  ) {
    tokens = await refreshAWeberToken(tokens.refreshToken)
  }

  const aweberFetch = async (
    url: string,
    options: RequestInit = {}
  ): Promise<Response> => {
    const makeRequest = (accessToken: string) =>
      fetch(url, {
        ...options,
        headers: {
          ...(options.headers || {}),
          Authorization: `Bearer ${accessToken}`,
        },
        signal: AbortSignal.timeout(AWEBER_TIMEOUT_MS),
      })

    let response = await makeRequest(tokens.accessToken)

    if (response.status === 401) {
      tokens = await refreshAWeberToken(tokens.refreshToken)

      response = await makeRequest(tokens.accessToken)
    }

    return response
  }

  const accountRes = await aweberFetch(
    'https://api.aweber.com/1.0/accounts'
  )

  const accountData = await safeJson(accountRes)

  if (!accountRes.ok) {
    console.error('AWeber account request failed:', accountData)

    return { ok: false, already: false, error: 'Unable to connect to AWeber' }
  }

  const accountId = accountData?.entries?.[0]?.id

  if (!accountId) {
    return {
      ok: false,
      already: false,
      error: 'AWeber account could not be found',
    }
  }

  const listsRes = await aweberFetch(
    `https://api.aweber.com/1.0/accounts/${accountId}/lists`
  )

  const listsData = await safeJson(listsRes)

  if (!listsRes.ok) {
    console.error('AWeber list request failed:', listsData)

    return { ok: false, already: false, error: 'Unable to find AWeber list' }
  }

  const list = listsData?.entries?.find(
    (item: any) => item.name === AWEBER_LIST_NAME
  )

  if (!list) {
    return {
      ok: false,
      already: false,
      error: 'Mind Sprint Players list was not found',
    }
  }

  // update_existing is deliberately not sent: if the email is already on
  // the list (including someone who unsubscribed), AWeber leaves it alone.
  const subscriberRes = await aweberFetch(
    `https://api.aweber.com/1.0/accounts/${accountId}/lists/${list.id}/subscribers`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email,
      }),
    }
  )

  const subscriberData = await safeJson(subscriberRes)

  if (looksAlreadySubscribed(subscriberRes.status, subscriberData)) {
    return { ok: true, already: true }
  }

  if (!subscriberRes.ok) {
    console.error('AWeber subscriber request failed:', subscriberData)

    return { ok: false, already: false, error: 'Unable to add subscriber' }
  }

  return { ok: true, already: false }
}

/**
 * Adds an email to the "Mind Sprint Players" list and records the notice
 * the player was shown. Never throws: callers get a result instead.
 *
 * If this email was already added successfully before (consent record
 * with aweberSubscribedAt), AWeber is not called again.
 */
export async function subscribeToMindSprintPlayers(
  email: string,
  options: {
    consentVersion: string
    consentText: string
    source: string
  }
): Promise<SubscribeResult> {
  const consentKey = getConsentKey(email)
  const existing = await readConsentRecord(email)

  if (existing && existing.aweberSubscribedAt) {
    return { ok: true, status: 'already-subscribed' }
  }

  const consentRecord: ConsentRecord = {
    email,
    consent: true,
    consentedAt: new Date().toISOString(),
    consentVersion: options.consentVersion,
    consentText: options.consentText,
    source: options.source,
    aweberSubscribedAt: null,
  }

  try {
    await redisSet(consentKey, JSON.stringify(consentRecord))
  } catch (error) {
    console.error('Mind Sprint consent record could not be saved:', error)
  }

  try {
    const result = await addToAWeberList(email)

    if (!result.ok) {
      return { ok: false, status: 'failed', error: result.error }
    }

    consentRecord.aweberSubscribedAt = new Date().toISOString()

    if (result.already) {
      consentRecord.alreadyOnList = true
    }

    try {
      await redisSet(consentKey, JSON.stringify(consentRecord))
    } catch (error) {
      console.error('Mind Sprint consent record could not be saved:', error)
    }

    return {
      ok: true,
      status: result.already ? 'already-subscribed' : 'subscribed',
    }
  } catch (error: any) {
    console.error('Mind Sprint AWeber subscribe error:', error)

    return {
      ok: false,
      status: 'failed',
      error: error?.message || 'Something went wrong',
    }
  }
}
