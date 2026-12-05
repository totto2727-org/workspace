#!/usr/bin/env bash
set -euo pipefail
lab=$(cd "$(dirname "$0")" && pwd -P)
cd "$lab/alchemy-poc"
export ALCHEMY_DIR="$lab/../../tmp/workerd-alchemy-cluster/alchemy-state"
exec pnpm exec alchemy "$@"
