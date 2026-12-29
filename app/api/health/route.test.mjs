import assert from 'node:assert/strict'
import test from 'node:test'
import { GET } from './route.js'

test('health identifies the reviewed route without requiring Vercel settings', async () => {
  const saved = process.env
  try {
    process.env = { ...saved }
    for (const key of ['VERCEL_ENV', 'VERCEL_URL', 'VERCEL_GIT_COMMIT_SHA']) delete process.env[key]
    const response = await GET()
    assert.equal(response.status, 200)
    assert.equal(response.headers.get('cache-control'), 'no-store')
    assert.deepEqual(await response.json(), { ok: true })
    const marker = response.headers.get('x-pninefive-setup')
    assert.match(marker, /^[a-f0-9]{64}$/)
    process.env.VERCEL_ENV = 'preview'
    assert.equal((await GET()).headers.get('x-pninefive-setup'), 'preview')
    process.env.VERCEL_ENV = 'production'
    process.env.VERCEL_GIT_COMMIT_SHA = 'a'.repeat(40)
    process.env.VERCEL_URL = 'demo.vercel.app'
    const live = await GET()
    assert.notEqual(live.headers.get('x-pninefive-setup'), marker)
    assert.match(live.headers.get('x-pninefive-build'), /^[a-f0-9]{64}$/)
  } finally {
    process.env = saved
  }
})
