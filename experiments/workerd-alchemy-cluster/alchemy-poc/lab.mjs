import { spawn, spawnSync } from 'node:child_process'
import { closeSync, mkdirSync, openSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { root, state, workerd } from '../paths.mjs'

export { nodes, root } from '../paths.mjs'

const env = Object.fromEntries(readFileSync(join(state, 'lab.env'), 'utf8').trim().split('\n').map(line => [line.slice(0, line.indexOf('=')), line.slice(line.indexOf('=') + 1)]))
const childEnv = { PATH: process.env.PATH, HOME: process.env.HOME, ...env }
const config = join(root, 'cluster.capnp')
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

const pidFile = node => join(state, `node-${node.name}.pid`)
const logFile = node => join(state, `node-${node.name}.log`)
function ownedPid(node) {
  let pid
  try { pid = Number(readFileSync(pidFile(node), 'utf8')) } catch (error) {
    if (error.code !== 'ENOENT') throw error
    return
  }
  if (!Number.isSafeInteger(pid) || pid <= 1) throw new Error(`Invalid PID: ${pid}`)
  const process = spawnSync('ps', ['-p', String(pid), '-o', 'command='], { encoding: 'utf8' })
  if (process.status !== 0) return
  if (!process.stdout.startsWith(`${workerd} serve `) || !process.stdout.includes(`127.0.0.1:${node.peer}`) || !process.stdout.includes(config)) {
    throw new Error(`PID ${pid} is not our node ${node.name}`)
  }
  return pid
}

async function waitFor(check, message) {
  for (let tries = 0; tries < 100; tries++) {
    if (await check()) return
    await sleep(100)
  }
  throw new Error(message)
}

export async function stop(node) {
  const pid = ownedPid(node)
  if (pid) {
    process.kill(pid, 'SIGTERM')
    await waitFor(() => !ownedPid(node), `Node ${node.name} did not stop`)
  }
  try { unlinkSync(pidFile(node)) } catch (error) { if (error.code !== 'ENOENT') throw error }
}

export async function start(node) {
  const existing = ownedPid(node)
  if (!existing) {
    const disk = join(state, `do-${node.name}`)
    mkdirSync(disk, { recursive: true })
    const cache = join(state, `cache-${node.name}`)
    mkdirSync(cache, { recursive: true })
    const log = openSync(logFile(node), 'a')
    let child
    try {
      child = spawn(workerd, [
        'serve', '--experimental', '--verbose',
        '--cluster-addr', `127.0.0.1:${node.peer}`,
        '--socket-addr', `base=127.0.0.1:${node.base}`,
        '--socket-addr', `smoke=127.0.0.1:${node.smoke}`,
        '--socket-addr', `docs=127.0.0.1:${node.docs}`,
        '--directory-path', `do-storage=${disk}`, `--directory-path`, `docs-cache=${cache}`, config,
      ], { env: { ...childEnv, WORKERD_LAB_NODE: node.name }, detached: true, stdio: ['ignore', log, log] })
      await new Promise((resolve, reject) => child.once('spawn', resolve).once('error', reject))
      writeFileSync(pidFile(node), `${child.pid}\n`)
      child.unref()
    } finally { closeSync(log) }
  }
  await waitFor(async () => {
    if (!ownedPid(node)) throw new Error(`Node ${node.name} exited, see ${logFile(node)}`)
    try { return (await fetch(`http://127.0.0.1:${node.peer}/ready`, { signal: AbortSignal.timeout(700) })).ok } catch { return false }
  }, `Node ${node.name} not ready, see ${logFile(node)}`)
  return { pid: ownedPid(node), peer: `http://127.0.0.1:${node.peer}`, smoke: `http://127.0.0.1:${node.smoke}`, docs: `http://127.0.0.1:${node.docs}` }
}

export function publish(name, path) {
  const result = spawnSync(workerd, ['deploy', '--experimental', path, '--name', name, '--bucket', env.WORKERD_CLUSTER_BUCKET], { cwd: dirname(path), env: childEnv, encoding: 'utf8', timeout: 60_000 })
  if (result.status !== 0) throw new Error(result.error?.message ?? result.stderr.trim())
  const receipt = result.stdout.trim()
  if (!receipt) throw new Error('workerd deploy returned no receipt')
  console.log(receipt)
  return { receipt }
}
