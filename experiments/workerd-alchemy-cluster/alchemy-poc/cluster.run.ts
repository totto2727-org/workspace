import { Resource, Stack, localState } from 'alchemy'
import * as Provider from 'alchemy/Provider'
import * as Effect from 'effect/Effect'
import { nodes, start, stop } from './lab.mjs'

interface Cluster extends Resource<'Lab.WorkerdCluster', { rollout: string }, { rollout: string, nodes: Awaited<ReturnType<typeof start>>[] }> {}
const Cluster = Resource<Cluster>('Lab.WorkerdCluster')
const ClusterProvider = Provider.succeed(Cluster, {
  list: () => Effect.succeed([]),
  reconcile: ({ news, output }) => Effect.promise(async () => {
    const ready = []
    for (const node of nodes) {
      if (output && news.rollout !== output.rollout) await stop(node)
      ready.push(await start(node))
    }
    return { rollout: news.rollout, nodes: ready }
  }),
  delete: () => Effect.promise(async () => { for (const node of nodes) await stop(node) }),
})

export default Stack('workerd-cluster-poc', { providers: ClusterProvider, state: localState() }, Effect.gen(function* () {
  const cluster = yield* Cluster('LocalNodes', { rollout: process.env.LAB_ROLLOUT ?? 'initial' })
  return { rollout: cluster.rollout, nodes: cluster.nodes }
}))
