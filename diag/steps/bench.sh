#!/bin/bash
# Times one site's builds side by side on one runner: 11ty, and each brrrty in $BINS (name=path ...).
# Runs on Actions only. Usage: bench.sh <site dir> <out dir> <runs>
set -u
SITE=$1; OUT=$2; RUNS=$3; HERE=$(cd "$(dirname "$0")" && pwd)
mkdir -p "$OUT"; cd "$SITE"
export TZ=UTC SOURCE_DATE_EPOCH=1767268800
REAL_NODE=$(command -v node)
E11=node_modules/@11ty/eleventy/cmd.cjs
PAGE=${EDIT_PAGE:-src/collections/posts/post-1.md}
now() { date +%s%N; }
t() { local n=$1; shift; local a; a=$(now); "$@" > "$OUT/last-$n.log" 2>&1; local rc=$?; local b; b=$(now); echo "$n $(( (b-a)/1000 )) rc=$rc" >> "$OUT/times.txt"; }
b() { # name bin
  local c="$RUNNER_TEMP/cache-$1"
  t "$1-$3" env XDG_CACHE_HOME="$c" BRRRTY_JS_FREEZE_CLOCK=1 "$2" build --quiet --output "$RUNNER_TEMP/out-$1"
}
cp "$PAGE" "$RUNNER_TEMP/page"
# A first build each, then edits.
for kv in $BINS; do rm -rf "$RUNNER_TEMP/cache-${kv%%=*}"; b "${kv%%=*}" "${kv#*=}" first; done
for i in $(seq "$RUNS"); do
  cp "$RUNNER_TEMP/page" "$PAGE"; printf '\n\nEdit %s.\n' "$i" >> "$PAGE"
  rm -rf "$RUNNER_TEMP/out11"; t eleventy node $E11 --quiet --output="$RUNNER_TEMP/out11"
  for kv in $BINS; do rm -rf "$RUNNER_TEMP/out-${kv%%=*}"; b "${kv%%=*}" "${kv#*=}" edit; done
done
# Loading the config alone, by what is hooked.
for i in $(seq "$RUNS"); do
  for m in none resolve load both; do
    for c in nocache cache; do
      if [ $c = cache ]; then export NODE_COMPILE_CACHE="$RUNNER_TEMP/ncc"; else unset NODE_COMPILE_CACHE; fi
      node "$HERE/load.mjs" $m "load-$c-$m" >> "$OUT/times.txt" 2>> "$OUT/load.err"
    done
  done
done
unset NODE_COMPILE_CACHE
# 11ty's own steps, and full CPU profiles of both sides.
DEBUG='Eleventy*' node $E11 --quiet --output="$RUNNER_TEMP/out11" > "$OUT/eleventy-debug.log" 2>&1
mkdir -p "$OUT/prof-eleventy"
node --cpu-prof --cpu-prof-interval 200 --cpu-prof-dir "$OUT/prof-eleventy" $E11 --quiet --output="$RUNNER_TEMP/out11" > /dev/null 2>&1
for kv in $BINS; do
  n=${kv%%=*}; mkdir -p "$OUT/prof-$n"
  printf '#!/bin/sh\nexec "%s" --cpu-prof --cpu-prof-interval 200 --cpu-prof-dir "%s" "$@"\n' "$REAL_NODE" "$OUT/prof-$n" > "$RUNNER_TEMP/nw-$n"; chmod +x "$RUNNER_TEMP/nw-$n"
  printf '\n\nTraced.\n' >> "$PAGE"
  BRRRTY_JS_TRACE=1 b "$n" "${kv#*=}" traced; cp "$OUT/last-$n-traced.log" "$OUT/trace-$n.log"
  printf '\n\nProfiled.\n' >> "$PAGE"
  BRRRTY_NODE="$RUNNER_TEMP/nw-$n" b "$n" "${kv#*=}" warm
  rm -f "$OUT/prof-$n"/*; printf '\n\nProfiled again.\n' >> "$PAGE"
  BRRRTY_JS_TRACE=1 BRRRTY_NODE="$RUNNER_TEMP/nw-$n" b "$n" "${kv#*=}" profiled; cp "$OUT/last-$n-profiled.log" "$OUT/trace-$n-profiled.log"
done
cp "$RUNNER_TEMP/page" "$PAGE"
python3 -I "$HERE/sum.py" "$OUT/times.txt" | tee "$OUT/summary.txt"
