#!/usr/bin/env bash
set -euo pipefail
lab=$(cd "$(dirname "$0")" && pwd -P)
state="$lab/../../tmp/workerd-alchemy-cluster"
mkdir -p "$state/rustfs" "$state/logs"
state=$(cd "$state" && pwd -P)
umask 077
if [[ ! -e "$state/lab.env" ]]; then
  printf 'AWS_ACCESS_KEY_ID=workerdlab\nAWS_SECRET_ACCESS_KEY=%s\nAWS_ENDPOINT_URL=http://127.0.0.1:19290\nAWS_REGION=us-east-1\nWORKERD_CLUSTER_KEY=%s\nWORKERD_CLUSTER_BUCKET=s3://workerd-lab/cluster\n' \
    "$(openssl rand -hex 24)" "$(openssl rand -hex 32)" > "$state/lab.env"
fi
set -a
source "$state/lab.env"
set +a
case "${1:-}" in
  serve)
    export RUSTFS_ACCESS_KEY="$AWS_ACCESS_KEY_ID" RUSTFS_SECRET_KEY="$AWS_SECRET_ACCESS_KEY"
    export RUSTFS_OBS_LOG_DIRECTORY="$state/logs"
    cd "$state"
    exec "$state/bin/rustfs" server --address 127.0.0.1:19290 "$state/rustfs"
    ;;
  bucket)
    curl -fsS --max-time 5 http://127.0.0.1:19290/health
    echo
    signed=(curl -fsS --max-time 10 --aws-sigv4 aws:amz:us-east-1:s3 --user "$AWS_ACCESS_KEY_ID:$AWS_SECRET_ACCESS_KEY")
    if ! "${signed[@]}" --head "$AWS_ENDPOINT_URL/workerd-lab" >/dev/null 2>&1; then
      "${signed[@]}" -X PUT -d '' "$AWS_ENDPOINT_URL/workerd-lab"
    fi
    ;;
  *) printf 'Usage: bash store.sh serve|bucket\n' >&2; exit 2 ;;
esac
