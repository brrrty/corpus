#!/bin/bash
# Probe for brrrty#909: 11ty and Brrrty in turn on one copy of the site, then a CPU profile of each.
set -u
# The harness's bare environment: with CI set, the site builds other pages.
if [ -z "${BARE:-}" ]; then exec env -i BARE=1 PATH="$PATH" HOME="$HOME" RUNNER_TEMP="$RUNNER_TEMP" GITHUB_WORKSPACE="$GITHUB_WORKSPACE" bash "$(realpath "$0")"; fi
K="$RUNNER_TEMP/keep"; P="$K/project"; O="$RUNNER_TEMP/turns"; mkdir -p "$O"
SHIM="$(find "$GITHUB_WORKSPACE/brrrty" -name freeze-time.cjs | head -1)"
export SOURCE_DATE_EPOCH="$(cat "$K/epoch")" TZ=America/Chicago LC_ALL=en_US.UTF-8 GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=safe.directory GIT_CONFIG_VALUE_0='*'
cd "$P"
B=node_modules/@11ty/eleventy/cmd.cjs; [ -f "$B" ] || B=node_modules/@11ty/eleventy/cmd.js
timed() { local n=$1; shift; local s=$(date +%s%N); "$@" > "$O/$n.log" 2>&1; local rc=$?; echo "$n $(( ($(date +%s%N) - s) / 1000000 )) rc=$rc" | tee -a "$O/times.txt"; rm -rf "$RUNNER_TEMP/o"; }
eleventy() { unshare -rn node --require "$SHIM" "$@" "$B" --quiet --output="$RUNNER_TEMP/o"; }
brr() { BRRRTY_JS_FREEZE_CLOCK=1 BRRRTY_JS_TRACE=1 unshare -rn "$RUNNER_TEMP/bin/brrrty" build --no-order-check --quiet --output "$RUNNER_TEMP/o"; }
for turn in 1 2 3; do
  timed "eleventy-$turn" eleventy
  timed "main-$turn" brr
  BRRRTY_PROBE_WALK=0.02 timed "walk02-$turn" brr
  BRRRTY_PROBE_WALK=0.000001 BRRRTY_PROBE_COMPARE=0.000001 timed "nowalk-$turn" brr
done
mkdir -p "$O/prof-eleventy" "$O/prof-brrrty"
timed prof-eleventy-run eleventy --cpu-prof --cpu-prof-interval 2000 --cpu-prof-dir="$O/prof-eleventy"
printf '#!/bin/sh\nexec "%s" --cpu-prof --cpu-prof-interval 2000 --cpu-prof-dir="%s" "$@"\n' "$(command -v node)" "$O/prof-brrrty" > "$RUNNER_TEMP/nw"; chmod +x "$RUNNER_TEMP/nw"
BRRRTY_NODE="$RUNNER_TEMP/nw" timed prof-brrrty-run brr
ls -l "$O"/prof-*; cat "$O/times.txt"
