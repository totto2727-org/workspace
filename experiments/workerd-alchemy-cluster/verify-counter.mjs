import assert from 'node:assert/strict'
import { randomUUID } from 'node:crypto'
import { nodes, start, stop } from './alchemy-poc/lab.mjs'

const path = `/verification-${randomUUID()}`
const [a, b] = nodes
async function increment(node) {
  const response = await fetch(`http://127.0.0.1:${node.smoke}${path}`, { signal: AbortSignal.timeout(10_000) })
  assert.equal(response.status, 200, `Counter on node ${node.name}`)
  return response.json()
}

const first = await increment(a)
const second = await increment(b)
assert.equal(first.count, 1)
assert.equal(second.count, 2)
assert.equal(first.revision, 'v1')
assert.equal(second.revision, 'v1')
assert.equal(typeof first.actor, 'string')
assert.equal(first.actor, second.actor, 'Both nodes must route to the same actor')
await stop(a)
try {
  const third = await increment(b)
  assert.equal(third.count, 3)
  assert.notEqual(third.actor, first.actor, 'The remaining node must take over the actor')
  console.log(JSON.stringify({ first, second, afterStoppingA: third }, null, 2))
} finally {
  await start(a)
}
