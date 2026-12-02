#!/usr/bin/env bash
# Build the rolldown variants to compare. Usage:
#   ./build-variants.sh <rolldown-checkout> <out-dir>
# Builds (release, fat LTO) each variant from fresh origin heads and copies its
# packages/rolldown/dist to <out-dir>/v/<name>/dist. Records SHAs in <out-dir>/v/<name>/SHA.
set -euo pipefail
RD=$(cd "$1" && pwd); OUT=$(mkdir -p "$2" && cd "$2" && pwd)
unset RUST_BACKTRACE
BRANCHES=(perf/js-hook-call-overhead perf/zero-copy-hook-code perf/js-glue-output-and-module-info)
cd "$RD"
if [ -n "$(git status --porcelain --untracked-files=no)" ]; then echo "rolldown checkout has local changes; aborting" >&2; exit 1; fi
git fetch origin main "${BRANCHES[@]}"
build() { # name, then git commands already applied
  (cd packages/rolldown && pnpm build-native:release)
  rm -rf "$OUT/v/$1"; mkdir -p "$OUT/v/$1"; cp -R packages/rolldown/dist "$OUT/v/$1/dist"
  { git rev-parse HEAD; git log -1 --format=%P HEAD; } > "$OUT/v/$1/SHA"
  echo "== built $1 at $(git rev-parse --short HEAD)"
}
git checkout -q --detach origin/main; build main
git checkout -q --detach origin/main
git -c user.name=bench -c user.email=bench@local merge --no-edit -q "${BRANCHES[@]/#/origin/}"
build combined
echo "done; variants in $OUT/v"
