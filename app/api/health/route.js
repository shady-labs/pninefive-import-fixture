export async function GET() {
  const headers = { 'Cache-Control': 'no-store' }
  const { VERCEL_ENV, VERCEL_URL, VERCEL_GIT_COMMIT_SHA } = process.env
  if (VERCEL_ENV === 'production' && VERCEL_URL && VERCEL_GIT_COMMIT_SHA) {
    const build = 'pninefive:' + VERCEL_URL + ':' + VERCEL_GIT_COMMIT_SHA
    const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(build))
    headers['X-Pninefive-Build'] = Array.from(new Uint8Array(digest), b => b.toString(16).padStart(2, '0')).join('')
  }
  return Response.json({ ok: true }, { headers })
}
