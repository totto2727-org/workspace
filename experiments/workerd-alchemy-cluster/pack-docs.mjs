import { createHash } from 'node:crypto'
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync, realpathSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
import { docsPayload as output } from './paths.mjs'

const dist = realpathSync(process.argv[2])
const workers = join(dist, 'rsc')
const assets = join(dist, 'client')
const q = JSON.stringify
const assetHash = createHash('sha256')
for (const file of readdirSync(assets, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile())
  .map(entry => relative(assets, join(entry.parentPath, entry.name)))
  .sort()) {
  const contents = readFileSync(join(assets, file))
  assetHash.update(`${file.length}:${file}:${contents.length}:`).update(contents)
}
const stagedAssets = join(output, 'assets', assetHash.digest('hex'))
const paths = readdirSync(workers, { recursive: true, withFileTypes: true })
  .filter(entry => entry.isFile() && /\.[cm]?js$/.test(entry.name))
  .map(entry => relative(workers, join(entry.parentPath, entry.name)))
  .sort((a, b) => a === 'index.js' ? -1 : b === 'index.js' ? 1 : a.localeCompare(b))
if (paths[0] !== 'index.js' || !readdirSync(assets).length) throw new Error(`Invalid Worker build: ${dist}`)
mkdirSync(output, { recursive: true })
if (!existsSync(stagedAssets)) {
  mkdirSync(resolve(stagedAssets, '..'), { recursive: true })
  cpSync(assets, stagedAssets, { recursive: true })
}
const digest = createHash('sha256')
for (const path of paths) {
  const contents = readFileSync(join(workers, path))
  const dest = join(output, 'modules', path)
  mkdirSync(resolve(dest, '..'), { recursive: true })
  writeFileSync(dest, contents)
  digest.update(path).update(contents)
}
const directives = Object.fromEntries([['headers', '_headers'], ['redirects', '_redirects'], ['ignore', '.assetsignore']].flatMap(([key, file]) => {
  try { return [[key, readFileSync(join(assets, file), 'utf8')]] } catch (error) { if (error.code !== 'ENOENT') throw error; return [] }
}))
const config = `using W = import "/workerd/workerd.capnp";
const deployment :W.Config = (
  services = [
    (name = "oxlint-docs", worker = (
      compatibilityDate = "2026-09-01", compatibilityFlags = ["nodejs_compat", "new_module_registry"],
      modules = [${paths.map(path => `\n        (name = ${q(path)}, esModule = embed ${q(`modules/${path}`)}),`).join('')}
      ],
      bindings = [
        (name = "ALCHEMY_STACK_NAME", text = "oxlint-docs"),
        (name = "ALCHEMY_STAGE", text = "local-cluster"),
        (name = "ASSETS", service = (name = "oxlint-docs-assets", entrypoint = "AssetWorker")),
      ],
      cacheApiOutbound = "docs-cache",
    )),
    (name = "oxlint-docs-assets", assets = (
      path = ${q(stagedAssets)},
      config = ${q(JSON.stringify(directives))},
      userWorker = "oxlint-docs",
    )),
  ],
);
`
writeFileSync(join(output, 'deployment.capnp'), config)
writeFileSync(join(output, 'digest'), `${digest.update(config).digest('hex')}\n`)
console.log(`${paths.length} Worker modules, assets at ${stagedAssets}`)
