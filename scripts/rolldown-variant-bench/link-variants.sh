#!/usr/bin/env bash
# Point each variant's dist at the app's rolldown deps. Usage: ./link-variants.sh <out-dir> <app-dir>
# Also moves the app's published rolldown dist aside (restore with ./restore.sh).
set -euo pipefail
OUT=$(cd "$1" && pwd); APP=$(cd "$2" && pwd)
STORE=$(cd "$APP" && node -p "require('path').dirname(require.resolve('rolldown/package.json',{paths:[require.resolve('vite/package.json')]}))")
STORE=$(cd "$STORE" && pwd -P); DEPS=$(dirname "$STORE")
echo "rolldown used by vite: $STORE ($(node -p "require('$STORE/package.json').version"))"
for v in "$OUT"/v/*/; do mkdir -p "$v/node_modules"; for d in @rolldown @oxc-project; do [ -e "$DEPS/$d" ] && ln -sfn "$DEPS/$d" "$v/node_modules/$d"; done; done
[ -L "$STORE/dist" ] || mv "$STORE/dist" "$OUT/published-dist"
echo "$STORE" > "$OUT/STORE"
