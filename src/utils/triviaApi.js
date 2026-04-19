/**
 * Fetches a session token from OpenTDB.
 * Tokens help the API avoid giving duplicate questions and reduce 429s.
 */
async function getSessionToken() {
  const cached = sessionStorage.getItem('otdb_token')
  if (cached) return cached
  const res = await fetch('https://opentdb.com/api_token.php?command=request')
  const data = await res.json()
  if (data.response_code === 0) {
    sessionStorage.setItem('otdb_token', data.token)
    return data.token
  }
  return null
}

/**
 * Resets an expired/exhausted session token.
 */
async function resetToken(token) {
  await fetch(`https://opentdb.com/api_token.php?command=reset&token=${token}`)
  sessionStorage.removeItem('otdb_token')
}

/**
 * OpenTDB response codes:
 *  0 = Success
 *  1 = No Results (not enough questions in this category/difficulty combo)
 *  2 = Invalid Parameter
 *  3 = Token Not Found
 *  4 = Token Empty (all questions exhausted — reset token)
 *  5 = Rate Limit (429) — wait 5s then retry
 */
const RESPONSE_MESSAGES = {
  1: 'Not enough questions available for the selected category/difficulty. Try fewer questions or a different category.',
  2: 'Invalid parameters sent to the API. Please go back and try again.',
  3: 'Session token not found. Refreshing…',
  4: 'You have seen all questions in this category! Resetting…',
  5: 'Too many requests. Retrying in a moment…',
}

/**
 * Fetches quiz questions with:
 * - Session token (reduces 429s and deduplicates)
 * - Exponential backoff retry on 429 / response_code 5
 * - Graceful handling of all OpenTDB error codes
 */
export async function fetchQuestions({ amount, category, difficulty, type }, maxRetries = 5) {
  let token = await getSessionToken()

  const buildUrl = (t) => {
    const params = new URLSearchParams({ amount })
    if (category) params.set('category', category)
    if (difficulty) params.set('difficulty', difficulty)
    if (type) params.set('type', type)
    if (t) params.set('token', t)
    return `https://opentdb.com/api.php?${params.toString()}`
  }

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    // Exponential back-off: 0ms, 1s, 2s, 4s, 8s …
    if (attempt > 0) {
      const delay = Math.min(1000 * 2 ** (attempt - 1), 10000)
      await new Promise((r) => setTimeout(r, delay))
    }

    let res
    try {
      res = await fetch(buildUrl(token))
    } catch (networkErr) {
      if (attempt === maxRetries) throw new Error('Network error. Check your connection and try again.')
      continue
    }

    // HTTP-level rate limit
    if (res.status === 429) {
      if (attempt === maxRetries) throw new Error('Still rate-limited after several retries. Please wait a minute and try again.')
      continue
    }

    if (!res.ok) throw new Error(`HTTP ${res.status} — please try again.`)

    const data = await res.json()

    // API-level response codes
    if (data.response_code === 0) return data.results

    if (data.response_code === 5) {
      // API-reported rate limit — back off and retry
      if (attempt === maxRetries) throw new Error(RESPONSE_MESSAGES[5])
      continue
    }

    if (data.response_code === 4) {
      // Token exhausted — reset and retry once
      if (token) await resetToken(token)
      token = await getSessionToken()
      if (attempt === maxRetries) throw new Error('All available questions have been used. Try a different category.')
      continue
    }

    if (data.response_code === 3) {
      // Token invalid — clear and retry without token
      sessionStorage.removeItem('otdb_token')
      token = null
      if (attempt === maxRetries) throw new Error(RESPONSE_MESSAGES[3])
      continue
    }

    // Codes 1 & 2 are not retryable
    throw new Error(RESPONSE_MESSAGES[data.response_code] || `Unexpected API error (code ${data.response_code})`)
  }

  throw new Error('Failed to load questions after multiple attempts. Please try again later.')
}
