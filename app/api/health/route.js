async function fingerprint(value) {
  const bytes = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(bytes), b => b.toString(16).padStart(2, '0')).join('')
}

export async function GET() {
  const marker = '13d47abf42c409c012158e0c04d001527d59905957320fd53b82b2a73c0ad144'
  const headers = { 'Cache-Control': 'no-store' }
  const { VERCEL_ENV, VERCEL_URL, VERCEL_GIT_COMMIT_SHA: sha } = process.env
  if (VERCEL_ENV && VERCEL_ENV !== 'production') {
    headers['X-Pninefive-Setup'] = 'preview'
  } else {
    headers['X-Pninefive-Setup'] = sha ? await fingerprint(marker + ':' + sha) : marker
    if (VERCEL_URL && sha) {
      headers['X-Pninefive-Build'] = await fingerprint('pninefive:' + VERCEL_URL + ':' + sha)
    }
  }
  return Response.json({ ok: true }, { headers })
}
