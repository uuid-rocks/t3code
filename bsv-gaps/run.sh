#!/usr/bin/env bash
# bsv r08b gaps: plugin-on run, then plugin-off control, in the package case.sh names.
set -uo pipefail
ARGS=(); pre() { :; }; extra() { :; }
source bsv-gaps/case.sh
cd "$PKG"
pre
echo "BSV_CASE $CASE key=$KEY args=${ARGS[*]:-<none>}"
BSV_MODE=select BSV_CACHE_KEY=$KEY vp test run --config ../../vite.config.ts --dir . --maxWorkers 3 "${ARGS[@]}"; on=$?
echo "BSV_RESULT $CASE plugin=on exit=$on"
BSV_MODE=off vp test run --config ../../vite.config.ts --dir . --maxWorkers 3 "${ARGS[@]}"; off=$?
echo "BSV_RESULT $CASE plugin=off exit=$off"
extra
exit 0
