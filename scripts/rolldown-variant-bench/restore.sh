#!/usr/bin/env bash
# Put the app's published rolldown dist back. Usage: ./restore.sh <out-dir>
set -euo pipefail; OUT=$(cd "$1" && pwd); STORE=$(cat "$OUT/STORE")
[ -L "$STORE/dist" ] && rm "$STORE/dist" && mv "$OUT/published-dist" "$STORE/dist" && echo restored
