import assert from 'node:assert/strict'

const response = await fetch('https://pninefive-import-fixture.vercel.app/api/health', {
  redirect: 'error',
  cache: 'no-store',
  signal: AbortSignal.timeout(10000)
})
assert.equal(response.status, 200)
assert.deepEqual(await response.json(), { ok: true })
assert.match(response.headers.get('x-pninefive-build') ?? '', /^[a-f0-9]{64}$/)
console.log('Production health and build header passed')
