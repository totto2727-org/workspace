import { resolve, join } from 'node:path'
import { fileURLToPath } from 'node:url'

export const root = fileURLToPath(new URL('./', import.meta.url))
export const state = resolve(root, '../../tmp/workerd-alchemy-cluster')
export const workerd = join(state, 'bin/workerd')
export const docsPayload = join(state, 'docs-payload')
export const nodes = [
  { name: 'a', base: 18201, smoke: 18211, docs: 18221, peer: 18231 },
  { name: 'b', base: 18202, smoke: 18212, docs: 18222, peer: 18232 },
]
