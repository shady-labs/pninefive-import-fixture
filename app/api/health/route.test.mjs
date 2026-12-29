import assert from 'node:assert/strict'
import test from 'node:test'
import { GET } from './route.js'

test('GET returns only a basic availability signal', async () => {
  const response = await GET()
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await response.json(), { ok: true })
})

test('only production identifies the deployed build', async () => {
  const saved = process.env
  try {
    process.env = { ...saved, VERCEL_ENV: 'preview', VERCEL_URL: 'demo.vercel.app', VERCEL_GIT_COMMIT_SHA: 'a'.repeat(40) }
    assert.equal((await GET()).headers.get('x-pninefive-build'), null)
    process.env.VERCEL_ENV = 'production'
    assert.match((await GET()).headers.get('x-pninefive-build'), /^[a-f0-9]{64}$/)
  } finally {
    process.env = saved
  }
})
