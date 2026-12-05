import { Resource, Stack, localState } from 'alchemy'
import * as Provider from 'alchemy/Provider'
import * as Effect from 'effect/Effect'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { publish, root } from './lab.mjs'

interface Deployment extends Resource<'Lab.WorkerdDeployment', { name: string, config: string, digest: string }, { receipt: string }> {}
const Deployment = Resource<Deployment>('Lab.WorkerdDeployment')
const DeploymentProvider = Provider.succeed(Deployment, {
  list: () => Effect.succeed([]),
  reconcile: ({ news }) => Effect.sync(() => publish(news.name, news.config)),
  delete: () => Effect.void,
})

export default Stack('workerd-deployment-poc', { providers: DeploymentProvider, state: localState() }, Effect.gen(function* () {
  const name = process.env.LAB_DEPLOYMENT ?? 'lab-counter'
  const externalConfig = process.env.LAB_CONFIG
  const config = externalConfig ? resolve(externalConfig) : join(root, 'smoke/deployment.capnp')
  const digest = externalConfig
    ? process.env.LAB_DIGEST
    : createHash('sha256')
        .update(readFileSync(config))
        .update(readFileSync(join(root, 'smoke/counter.js')))
        .update(readFileSync(join(root, 'smoke/revision.txt')))
        .digest('hex')
  if (!digest) throw new Error('Set LAB_DIGEST to the payload digest when using LAB_CONFIG.')
  const deployment = yield* Deployment('PublishToBucket', { name, config, digest })
  return { receipt: deployment.receipt }
}))
