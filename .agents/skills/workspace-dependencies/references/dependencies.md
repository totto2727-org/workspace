# Workspace repository dependencies

[dependencies.json](dependencies.json) contains the source evidence. Follow the [maintenance procedure](maintenance.md) to regenerate this diagram and table with the MoonBit script.

50 repositories, 90 dependency pairs. Arrows point from the provider to the consumer. Solid arrows show pinned references that may need an update. Dotted arrows show relationships to verify or review.

## Package, tool, and operational relationships

```mermaid
flowchart LR
    n10["admiral"] --> n14["c-plugin"]
    n10["admiral"] --> n12["mbtlint"]
    n10["admiral"] --> n8["serde"]
    n10["admiral"] --> n24["workspace"]
    n6["agent"] --> n24["workspace"]
    n32["agent-core-sdk"] --> n20["codex-sdk"]
    n32["agent-core-sdk"] --> n31["opencode-sdk"]
    n19["agent-sdk"] --> n23["workgraph"]
    n15["caseyard"] -.-> n14["c-plugin"]
    n20["codex-sdk"] --> n19["agent-sdk"]
    n20["codex-sdk"] --> n23["workgraph"]
    n11["effront"] --> n27["oxlint-docs"]
    n11["effront"] --> n22["projektor"]
    n16["flowdeck"] --> n3["nix"]
    n41["gitignore-patterns"] --> n15["caseyard"]
    n41["gitignore-patterns"] --> n45["cloudflare-os-starter"]
    n41["gitignore-patterns"] --> n29["decision-kit"]
    n41["gitignore-patterns"] --> n26["effect-http"]
    n41["gitignore-patterns"] --> n38["effect-identify"]
    n41["gitignore-patterns"] --> n40["effect-ui-plugins"]
    n41["gitignore-patterns"] --> n11["effront"]
    n41["gitignore-patterns"] --> n25["glossshift"]
    n41["gitignore-patterns"] --> n7["infra"]
    n41["gitignore-patterns"] --> n17["monorepo"]
    n41["gitignore-patterns"] --> n21["nix-cache"]
    n41["gitignore-patterns"] --> n9["oxlint"]
    n41["gitignore-patterns"] --> n27["oxlint-docs"]
    n41["gitignore-patterns"] --> n22["projektor"]
    n41["gitignore-patterns"] --> n46["template-vite-plus-app"]
    n41["gitignore-patterns"] --> n47["template-vite-plus-lib"]
    n41["gitignore-patterns"] --> n35["tsukuyomi-wasm"]
    n25["glossshift"] -.-> n16["flowdeck"]
    n25["glossshift"] --> n3["nix"]
    n2["llm"] --> n23["workgraph"]
    n18["moon-nix"] --> n8["serde"]
    n18["moon-nix"] --> n49["template-moonbit-simple"]
    n33["open-connector"] -.-> n3["nix"]
    n31["opencode-sdk"] --> n19["agent-sdk"]
    n31["opencode-sdk"] --> n23["workgraph"]
    n9["oxlint"] --> n29["decision-kit"]
    n9["oxlint"] --> n40["effect-ui-plugins"]
    n9["oxlint"] -.-> n27["oxlint-docs"]
    n9["oxlint"] --> n35["tsukuyomi-wasm"]
    n8["serde"] --> n20["codex-sdk"]
    n8["serde"] --> n31["opencode-sdk"]
    n34["tsukuyomi-lang"] -.-> n44["tsukuyomi-benchmarks"]
    n34["tsukuyomi-lang"] -.-> n35["tsukuyomi-wasm"]
    n35["tsukuyomi-wasm"] --> n34["tsukuyomi-lang"]
    n0["x"] --> n20["codex-sdk"]
    n0["x"] --> n23["workgraph"]
```

Shared CI dependencies appear only in the table and JSON. If a pair has more than one relationship, the diagram uses a solid arrow when any displayed relationship is pinned.

## Providers and consumers

| Provider | Consumer | Relationship | Evidence files |
| --- | --- | --- | --- |
| `admiral` | `c-plugin` | mooncakes: pin | `moon.mod` |
| `admiral` | `mbtlint` | mooncakes: pin | `moon.mod` |
| `admiral` | `serde` | nix: pin, mooncakes: pin | `flake.lock`, `src/cmd/serde-gen/moon.mod` |
| `admiral` | `workspace` | mooncakes: pin | `.agents/skills/workspace-dependencies/scripts/dependencies.mbtx` |
| `agent` | `workspace` | skills: pin | `skills-lock.json` |
| `agent-core-sdk` | `codex-sdk` | mooncakes: pin | `moon.mod` |
| `agent-core-sdk` | `opencode-sdk` | mooncakes: pin | `moon.mod` |
| `agent-sdk` | `workgraph` | mooncakes: pin | `package/workgraph-agent-cli/moon.mod`, `package/workgraph-codex-cli/moon.mod`, `package/workgraph-opencode-cli/moon.mod` |
| `caseyard` | `c-plugin` | contract: review | `AGENTS.md` |
| `codex-sdk` | `agent-sdk` | mooncakes: pin | `moon.mod` |
| `codex-sdk` | `workgraph` | mooncakes: pin | `package/workgraph-codex-cli/moon.mod` |
| `effront` | `oxlint-docs` | npm: pin | `package.json` |
| `effront` | `projektor` | npm: pin | `package.json` |
| `flowdeck` | `nix` | nix: pin | `share/my/flake.lock` |
| `gitignore-patterns` | `caseyard` | npm: pin | `package.json` |
| `gitignore-patterns` | `cloudflare-os-starter` | npm: pin | `package.json` |
| `gitignore-patterns` | `decision-kit` | npm: pin | `package.json` |
| `gitignore-patterns` | `effect-http` | npm: pin | `package.json` |
| `gitignore-patterns` | `effect-identify` | npm: pin | `package.json` |
| `gitignore-patterns` | `effect-ui-plugins` | npm: pin | `package.json` |
| `gitignore-patterns` | `effront` | npm: pin | `package.json`, `app/docs/package.json`, `examples/basic/package.json`, `examples/loading/package.json`, `examples/markdown/package.json`, `packages/create-effront/templates/bun/package.json`, `packages/create-effront/templates/node/package.json`, `packages/create-effront/templates/cloudflare/package.json`, `packages/create-effront/templates/alchemy-cloudflare/package.json` |
| `gitignore-patterns` | `glossshift` | npm: pin | `package.json` |
| `gitignore-patterns` | `infra` | npm: pin | `package.json` |
| `gitignore-patterns` | `monorepo` | npm: pin | `package.json` |
| `gitignore-patterns` | `nix-cache` | npm: pin | `package.json` |
| `gitignore-patterns` | `oxlint` | npm: pin | `package.json` |
| `gitignore-patterns` | `oxlint-docs` | npm: pin | `package.json` |
| `gitignore-patterns` | `projektor` | npm: pin | `package.json` |
| `gitignore-patterns` | `template-vite-plus-app` | npm: pin | `package.json` |
| `gitignore-patterns` | `template-vite-plus-lib` | npm: pin | `package.json` |
| `gitignore-patterns` | `tsukuyomi-wasm` | npm: pin | `package.json` |
| `glossshift` | `flowdeck` | contract: review | `src/workflows/jcode_translation/glossshift.rs` |
| `glossshift` | `nix` | nix: pin | `share/my/macos/flake.lock` |
| `llm` | `workgraph` | mooncakes: pin | `package/workgraph-llm/moon.mod` |
| `monorepo` | `admiral` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `agent` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `agent-core-sdk` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `agent-sdk` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `atlas-to-kysely` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/flakehub-publish-rolling.yml` |
| `monorepo` | `c-plugin` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `caseyard` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `codex-sdk` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `decision-kit` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `effect-http` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `effect-identify` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `effect-ui-plugins` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `effront` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml`, `.github/workflows/deploy-docs.yml` |
| `monorepo` | `flowdeck` | github-actions: pin, github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/flakehub-publish-rolling.yml` |
| `monorepo` | `geo` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `gitignore-patterns` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `glossshift` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/flakehub-publish-rolling.yml` |
| `monorepo` | `infra` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `lens` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `llm` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml`, `.github/workflows/copilot-setup-steps.yml` |
| `monorepo` | `llm-profiles` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `mbtlint` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `serde` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `moonbit-overlay` | github-actions: verify | `.github/workflows/flakehub-publish-rolling.yml` |
| `monorepo` | `nix-cache` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `opencode-sdk` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `oxlint` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `oxlint-docs` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/deploy-docs.yml` |
| `monorepo` | `projektor` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/deploy.yml` |
| `monorepo` | `template-go-simple` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `template-haskell-simple` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `template-moonbit-simple` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `template-rust-simple` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `template-vite-plus-app` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `template-vite-plus-lib` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `tsukuyomi-benchmarks` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `tsukuyomi-lang` | github-actions: pin | `.github/workflows/ci.yml` |
| `monorepo` | `tsukuyomi-wasm` | github-actions: verify | `.github/workflows/ci.yml` |
| `monorepo` | `workgraph` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `monorepo` | `x` | github-actions: verify | `.github/workflows/ci.yml`, `.github/workflows/publish.yml` |
| `moon-nix` | `serde` | nix: pin | `flake.lock` |
| `moon-nix` | `template-moonbit-simple` | nix: pin | `flake.lock` |
| `open-connector` | `nix` | contract: review | `share/packages-scripts.nix` |
| `opencode-sdk` | `agent-sdk` | mooncakes: pin | `moon.mod` |
| `opencode-sdk` | `workgraph` | mooncakes: pin | `package/workgraph-opencode-cli/moon.mod` |
| `oxlint` | `decision-kit` | npm: pin | `package.json` |
| `oxlint` | `effect-ui-plugins` | npm: pin | `package.json` |
| `oxlint` | `oxlint-docs` | contract: review | `README.md` |
| `oxlint` | `tsukuyomi-wasm` | npm: pin | `package.json` |
| `serde` | `codex-sdk` | mooncakes: pin | `moon.mod` |
| `serde` | `opencode-sdk` | mooncakes: pin | `moon.mod` |
| `tsukuyomi-lang` | `tsukuyomi-benchmarks` | contract: review | `runner/tky.mod`, `COMPATIBILITY.md` |
| `tsukuyomi-lang` | `tsukuyomi-wasm` | contract: review | `public/manifest.json`, `src/http-constants.ts` |
| `tsukuyomi-wasm` | `tsukuyomi-lang` | nix: pin | `toolchain/package.nix` |
| `x` | `codex-sdk` | mooncakes: pin | `moon.mod` |
| `x` | `workgraph` | mooncakes: pin | `package/workgraph-core/moon.mod`, `package/workgraph-agent-cli/moon.mod` |

Evidence paths are relative to the consumer repository. See the JSON inventory for reference values and unresolved dependencies.

## Repositories

| ID | Workspace path | Status |
| --- | --- | --- |
| `x` | `package/x` | mapped |
| `geo` | `package/geo` | mapped |
| `llm` | `fork/package/llm` | mapped |
| `nix` | `nix` | mapped |
| `lens` | `package/lens` | mapped |
| `mdts` | `app/mdts` | mapped |
| `agent` | `agent` | mapped |
| `infra` | `infra` | mapped |
| `serde` | `package/serde` | mapped |
| `oxlint` | `package/oxlint` | mapped |
| `admiral` | `package/admiral` | mapped |
| `effront` | `package/effront` | mapped |
| `mbtlint` | `package/mbtlint` | mapped |
| `tui.mbt` | `fork/package/tui.mbt` | mapped |
| `c-plugin` | `app/c-plugin` | mapped |
| `caseyard` | `package/caseyard` | mapped |
| `flowdeck` | `app/flowdeck` | mapped |
| `monorepo` | `monorepo` | mapped |
| `moon-nix` | `fork/package/moon-nix` | mapped |
| `agent-sdk` | `package/agent-sdk/agent-sdk` | mapped |
| `codex-sdk` | `package/agent-sdk/codex-sdk` | mapped |
| `nix-cache` | `app/nix-cache` | mapped |
| `projektor` | `app/projektor` | mapped |
| `workgraph` | `package/workgraph` | mapped |
| `workspace` | `.` | root |
| `glossshift` | `app/glossshift` | mapped |
| `effect-http` | `package/effect-http` | mapped |
| `oxlint-docs` | `app/oxlint-docs` | mapped |
| `syntree.mbt` | `fork/package/syntree.mbt` | mapped |
| `decision-kit` | `package/decision-kit` | mapped |
| `llm-profiles` | `package/llm-profiles` | mapped |
| `opencode-sdk` | `package/agent-sdk/opencode-sdk` | mapped |
| `agent-core-sdk` | `package/agent-sdk/agent-core-sdk` | mapped |
| `open-connector` | `fork/app/open-connector` | mapped |
| `tsukuyomi-lang` | `toolchain/tsukuyomi-lang` | mapped |
| `tsukuyomi-wasm` | `toolchain/tsukuyomi-wasm` | mapped |
| `alchemy-workerd` | `toolchain/alchemy-workerd` | mapped |
| `atlas-to-kysely` | `app/atlas-to-kysely` | mapped |
| `effect-identify` | `package/effect-identify` | mapped |
| `moonbit-overlay` | `toolchain/moonbit-overlay` | mapped |
| `effect-ui-plugins` | `package/effect-ui-plugins` | mapped |
| `gitignore-patterns` | `package/gitignore-patterns` | mapped |
| `template-go-simple` | `template/go-simple` | mapped |
| `template-rust-simple` | `template/rust-simple` | mapped |
| `tsukuyomi-benchmarks` | `toolchain/tsukuyomi-benchmarks` | mapped |
| `cloudflare-os-starter` | `fork/app/cloudflare-os-starter` | mapped |
| `template-vite-plus-app` | `template/vite-plus-app` | mapped |
| `template-vite-plus-lib` | `template/vite-plus-lib` | mapped |
| `template-haskell-simple` | `template/haskell-simple` | mapped |
| `template-moonbit-simple` | `template/moonbit-simple` | mapped |
