# Workspace

This repository coordinates independent Git repositories. Each repository keeps its own history, branches, checks, and releases; the root does not build them as a unit, use Git submodules, or pin child commits.

## Layout and work policy

- **Primary checkouts are for people.** This covers the root and mapped child checkouts. Agents may inspect them, initialize missing clones, fetch refs, and manage linked worktrees without modifying primary branches or working files. Never edit, switch, pull, stash, or reset a primary checkout unless explicitly requested.
- **`worktree/<repository-id>/<task-slug>/` is for AI tasks.** Create, use, and clean up your own linked worktrees without asking, using one worktree per affected repository (`workspace` for this root) and a short lowercase kebab-case slug. Leave other tasks' worktrees and shared branches alone. Read-only inspection does not need a worktree.
- **Mapped checkout paths** reflect role: `app/`, `package/`, `package/<domain>/`, `template/`, `fork/<role>/`, `toolchain/`, or another path when clearer.
- **`tmp/`** is for temporary artifacts, not task worktrees. Both `worktree/` and `tmp/` are ignored and never registered in the Repository Map.
- Follow each child repository's `AGENTS.md`; validate, commit, and release each repository independently.

## Skills

Write workspace-owned skills, references, and user-facing script output in English.

- [workspace-repo](.agents/skills/workspace-repo/SKILL.md): Initialize, inspect, or update mapped clones; manage linked worktrees.
- [repository-lifecycle](.agents/skills/repository-lifecycle/SKILL.md): Create, register, or archive repositories in both `infra` and `workspace` (Repository Map and `.gitignore`).
- [workspace-dependencies](.agents/skills/workspace-dependencies/SKILL.md): Inspect or refresh the dependency inventory and evaluate downstream updates.

## Setup

Clone `https://github.com/totto2727-org/workspace.git`, then use [workspace-repo](.agents/skills/workspace-repo/SKILL.md) to initialize only the mapped checkouts you need.

## Repository Map

| Repository | Repository URL | Workspace Path |
| --- | --- | --- |
| agent | https://github.com/totto2727-org/agent.git | `agent/` |
| monorepo | https://github.com/totto2727-org/monorepo.git | `monorepo/` |
| infra | https://github.com/totto2727-org/infra.git | `infra/` |
| nix | https://github.com/totto2727-dotfiles/nix.git | `nix/` |
| agent-core-sdk | https://github.com/totto2727-org/agent-core-sdk.git | `package/agent-sdk/agent-core-sdk/` |
| agent-sdk | https://github.com/totto2727-org/agent-sdk.git | `package/agent-sdk/agent-sdk/` |
| codex-sdk | https://github.com/totto2727-org/codex-sdk.git | `package/agent-sdk/codex-sdk/` |
| opencode-sdk | https://github.com/totto2727-org/opencode-sdk.git | `package/agent-sdk/opencode-sdk/` |
| atlas-to-kysely | https://github.com/totto2727-org/atlas-to-kysely.git | `app/atlas-to-kysely/` |
| auth-proxy | https://github.com/totto2727-org/auth-proxy.git | `app/auth-proxy/` |
| cloudflare-os-starter | https://github.com/totto2727-org/cloudflare-os-starter.git | `fork/app/cloudflare-os-starter/` |
| fatedb | https://github.com/totto2727-org/fatedb.git | `app/fatedb/` |
| flowdeck | https://github.com/totto2727-org/flowdeck.git | `app/flowdeck/` |
| glossshift | https://github.com/totto2727-org/glossshift.git | `app/glossshift/` |
| mdts | https://github.com/totto2727-org/mdts.git | `app/mdts/` |
| nix-cache | https://github.com/totto2727-org/nix-cache.git | `app/nix-cache/` |
| open-connector | https://github.com/totto2727-org/open-connector.git | `fork/app/open-connector/` |
| oxlint-docs | https://github.com/totto2727-org/oxlint-docs.git | `app/oxlint-docs/` |
| projektor | https://github.com/totto2727-org/projektor.git | `app/projektor/` |
| llm | https://github.com/totto2727-org/llm.git | `fork/package/llm/` |
| moon-nix | https://github.com/totto2727-org/moon-nix.git | `fork/package/moon-nix/` |
| reylo | https://github.com/totto2727-org/reylo.git | `fork/package/reylo/` |
| syntree.mbt | https://github.com/totto2727-org/syntree.mbt.git | `fork/package/syntree.mbt/` |
| tui.mbt | https://github.com/totto2727-org/tui.mbt.git | `fork/package/tui.mbt/` |
| admiral | https://github.com/totto2727-org/admiral.git | `package/admiral/` |
| decision-kit | https://github.com/totto2727-org/decision-kit.git | `package/decision-kit/` |
| e2e | https://github.com/totto2727-org/e2e.git | `package/e2e/` |
| effect-http | https://github.com/totto2727-org/effect-http.git | `package/effect-http/` |
| effect-identify | https://github.com/totto2727-org/effect-identify.git | `package/effect-identify/` |
| effect-reylo | https://github.com/totto2727-org/effect-reylo.git | `package/effect-reylo/` |
| effect-ui-plugins | https://github.com/totto2727-org/effect-ui-plugins.git | `package/effect-ui-plugins/` |
| effront | https://github.com/totto2727-org/effront.git | `package/effront/` |
| fsl-testgen-target-tanstack-oracles | https://github.com/totto2727-org/fsl-testgen-target-tanstack-oracles.git | `package/fsl-testgen-target-tanstack-oracles/` |
| geo | https://github.com/totto2727-org/geo.git | `package/geo/` |
| gitignore-patterns | https://github.com/totto2727-org/gitignore-patterns.git | `package/gitignore-patterns/` |
| lens | https://github.com/totto2727-org/lens.git | `package/lens/` |
| llm-profiles | https://github.com/totto2727-org/llm-profiles.git | `package/llm-profiles/` |
| mbtlint | https://github.com/totto2727-org/mbtlint.git | `package/mbtlint/` |
| model | https://github.com/totto2727-org/model.git | `package/model/` |
| oxlint | https://github.com/totto2727-org/oxlint.git | `package/oxlint/` |
| workgraph | https://github.com/totto2727-org/workgraph.git | `package/workgraph/` |
| x | https://github.com/totto2727-org/x.git | `package/x/` |
| template-go-simple | https://github.com/totto2727-org/template-go-simple.git | `template/go-simple/` |
| template-haskell-simple | https://github.com/totto2727-org/template-haskell-simple.git | `template/haskell-simple/` |
| template-moonbit-simple | https://github.com/totto2727-org/template-moonbit-simple.git | `template/moonbit-simple/` |
| template-rust-simple | https://github.com/totto2727-org/template-rust-simple.git | `template/rust-simple/` |
| template-vite-plus-app | https://github.com/totto2727-org/template-vite-plus-app.git | `template/vite-plus-app/` |
| template-vite-plus-lib | https://github.com/totto2727-org/template-vite-plus-lib.git | `template/vite-plus-lib/` |
| alchemy-workerd | https://github.com/totto2727-org/alchemy-workerd.git | `toolchain/alchemy-workerd/` |
| tsukuyomi-benchmarks | https://github.com/totto2727-org/tsukuyomi-benchmarks.git | `toolchain/tsukuyomi-benchmarks/` |
| tsukuyomi-lang | https://github.com/totto2727-org/tsukuyomi-lang.git | `toolchain/tsukuyomi-lang/` |
| tsukuyomi-wasm | https://github.com/totto2727-org/tsukuyomi-wasm.git | `toolchain/tsukuyomi-wasm/` |
| unkernel-nixos | https://github.com/totto2727-org/unkernel-nixos.git | `toolchain/unkernel-nixos/` |

## Upstream-first Fork Policy

- Keep repositories under `fork/` close to upstream; prefer upstream implementations, dependencies, and toolchains over workspace-wide preferences.
- Limit fork changes to required deployment configuration or demonstrated compatibility, security, or operational fixes—no optional refactors or tooling migrations.
- Keep `origin` on the fork and `upstream` on the original repository; open workspace PRs against `origin`.
- Moving additional repositories into `fork/` requires explicit user approval.

## Workspace generation scripts

- Write new root generators in [MoonBit script mode](https://docs.moonbitlang.com/en/stable/toolchain/moon/script-mode.html) targeting Wasm (native/JS only if Wasm cannot meet a verified requirement).
- Prefer MoonBit core, `moonbitlang/x`, `totto2727/*`, `moonbitstack/*`, or `mizchi/*` packages, with Bit for Git operations and [Admiral](https://mooncakes.io/docs/totto2727/admiral) for CLI parsing.
