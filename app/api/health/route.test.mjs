import assert from 'node:assert/strict'
import test from 'node:test'
import { GET } from './route.js'

test('GET returns only a basic availability signal', async () => {
  const response = await GET()
  assert.equal(response.status, 200)
  assert.equal(response.headers.get('cache-control'), 'no-store')
  assert.deepEqual(await response.json(), { ok: true })
})
