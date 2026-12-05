# Alchemy and workerd cluster experiment

This prototype uses Alchemy custom resources to start and roll two workerd processes, and to publish a Worker to their shared RustFS bucket.
It does not use the standard Alchemy Cloudflare provider and is not a reusable provider package.
It runs entirely on loopback and does not require a Cloudflare account.

## How the deployment paths differ

For a managed deployment, the standard Alchemy Cloudflare provider uploads Worker modules and binding metadata to the Workers API in a Cloudflare account.
Cloudflare's control plane owns activation and routing, and separate resources can provision services such as D1, KV, and R2 in that account.

This experiment uses Alchemy to track two local resources.
The deployment resource invokes `workerd deploy`, which writes a versioned Cap'n Proto config, a manifest, and a conditional catalog update to the shared object store.
The CLI does not call the running nodes, so the cluster resource restarts the workerd processes one at a time to load the new catalog.
The operator supplies sockets and storage services rather than provisioning them through a Cloudflare account.
See [the workerd catalog format](https://github.com/cloudflare/workerd/blob/v1.20261203.1/src/workerd/server/cluster/deploy.rs).

## Requirements

The experiment was verified on macOS arm64 with Node.js `26.14.0`, pnpm `12.26.0`, Alchemy `2.0.0-beta.88`, [workerd `1.20261203.1`](https://github.com/cloudflare/workerd/releases/tag/v1.20261203.1), and [RustFS `1.0.7`](https://github.com/rustfs/rustfs/releases/tag/1.0.7).
The scripts also require Bash, OpenSSL, an S3 SigV4-capable curl, `shasum`, `tar`, and `unzip`.

Run all commands below from `experiments/workerd-alchemy-cluster` in the workspace checkout that contains this experiment.
The scripts keep binaries, generated credentials, payloads, logs, and state under that checkout's ignored `tmp/workerd-alchemy-cluster/` directory.

```sh
bash install-binaries.sh
(cd alchemy-poc && pnpm install --frozen-lockfile)
```

The installer verifies the pinned archive checksums and supports macOS arm64 only.
On another platform, place the matching workerd and RustFS executables in `<workspace checkout>/tmp/workerd-alchemy-cluster/bin/` as `workerd` and `rustfs`.
Other platforms have not been tested with this prototype.

## Start, publish, and verify the cluster

Start RustFS in its own terminal and leave it running:

```sh
bash store.sh serve
```

From another terminal in the experiment directory, create the bucket, start the two nodes, and publish a SQL-backed Durable Object:

```sh
bash store.sh bucket
bash run-alchemy.sh deploy --stage lab --no-input --yes cluster.run.ts
curl --fail http://127.0.0.1:18231/ready
curl --fail http://127.0.0.1:18232/ready
bash run-alchemy.sh deploy --stage lab-counter --no-input --yes deployment.run.ts
```

On a fresh bucket, `http://127.0.0.1:18211/` and `http://127.0.0.1:18212/` return HTTP 500 both before publication and after publication without a restart.
Those listeners refer to a service that the running processes have not loaded.
Roll the nodes to activate the deployment, then verify the counter:

```sh
LAB_ROLLOUT=counter-v1 bash run-alchemy.sh deploy --stage lab --no-input --yes cluster.run.ts
node verify-counter.mjs
```

The verifier calls the same object through both nodes and expects counts `1` and `2` with the same actor ID.
It stops node A and expects count `3` and a new actor ID through node B, then restores node A.
Use a new `LAB_ROLLOUT` value for each catalog revision you want to activate.
If you stop a workerd process separately, use `--force` with the current `LAB_ROLLOUT` to reconcile the nodes and refresh the Alchemy output.

## Deploy and verify oxlint-docs

Build oxlint-docs from its own checkout using its repository's normal local tasks.
The tested revision is [`13e8563`](https://github.com/totto2727-org/oxlint-docs/commit/13e8563133112b5f38be178b910d11ed37dc6aa8).

```sh
# Run from the oxlint-docs checkout.
nix develop -c vp install --frozen-lockfile
nix develop -c vp run build
```

Return to the experiment directory and set `OX_DOCS` to the absolute path to that checkout.
The packer stages static assets in a fingerprinted local directory and writes a Cap'n Proto config with the Worker modules and bindings.
The assets directory must also exist on any host that serves this specific payload.

```sh
node pack-docs.mjs "$OX_DOCS/dist"
payload=$(node --input-type=module -e "import { docsPayload } from './paths.mjs'; console.log(docsPayload)")
LAB_DEPLOYMENT=oxlint-docs \
  LAB_CONFIG="$payload/deployment.capnp" \
  LAB_DIGEST="$(cat "$payload/digest")" \
  bash run-alchemy.sh deploy --stage lab-docs --no-input --yes deployment.run.ts
LAB_ROLLOUT=oxlint-docs-1 bash run-alchemy.sh deploy --stage lab --no-input --yes cluster.run.ts
node verify-docs.mjs "$OX_DOCS"
```

If Chromium is missing, install it from the oxlint-docs checkout with `nix develop -c vp exec playwright install chromium`.
Open [node A](http://127.0.0.1:18221/ja/guide/getting-started) or [node B](http://127.0.0.1:18222/ja/guide/getting-started).
The browser check writes a screenshot and response matrix to `<workspace checkout>/tmp/workerd-alchemy-cluster/evidence/`.

## Stop without deleting data

```sh
bash run-alchemy.sh destroy --stage lab --no-input --yes cluster.run.ts
```

This stops the two workerd processes without removing data.
Stop RustFS in the terminal that started it.
The Alchemy deployment provider does not remove catalog entries on destroy.

## Findings and limits

- Nodes read the published catalog at startup, so publishing to a live cluster does not hot-reload it.
- RustFS holds leases, the deployment catalog, and durable actor state.
  Each node has its own local SQLite and cache directories, and no shared block device is required.
- The published oxlint-docs Worker served English and Japanese HTML and React Flight on both nodes.
  Chromium loaded static CSS and JavaScript and navigated between articles without page errors.
- Full Projektor deployment was not tested.
  The Wrangler translator for `workerd deploy` rejects features such as D1, KV, R2, and Assets used by the application's Worker graph.
- The experiment does not verify multi-host networking, production availability, zero-downtime rollout, or crash recovery.
  Some bucket requests required a retry during the original local run.
  Cluster traffic is not encrypted, so never expose the peer ports outside a private network.

See [the workerd cluster schema](https://github.com/cloudflare/workerd/blob/v1.20261203.1/src/workerd/server/workerd.capnp) for the catalog lifecycle and deployment restrictions.
[alchemy-celld](https://github.com/joelhooks/alchemy-celld) informed the separation of node lifecycle and application publication, but this experiment does not run celld.
