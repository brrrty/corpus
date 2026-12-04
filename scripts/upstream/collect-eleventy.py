#!/usr/bin/env python3
"""Merge the shim's JSONL into eleventy.json (builds, deduplicated) and summary.json.
usage: collect-eleventy.py <records-dir> <ava-tap-output> <out-dir> <version>"""
import collections, glob, json, os, re, sys

rec_dir, tap, out, version = sys.argv[1:5]
kept, dropped, seen = [], collections.Counter(), set()
for f in sorted(glob.glob(os.path.join(rec_dir, "*.jsonl"))):
    for line in open(f, encoding="utf-8"):
        try:
            r = json.loads(line)
        except ValueError:
            dropped["unparsable-record"] += 1
            continue
        if "kept" not in r:
            dropped[r.get("dropped", "unknown")] += 1
            continue
        k = r["kept"]
        k["from"] = r.get("where")
        key = json.dumps({x: k.get(x) for x in ("input", "files", "options", "mode", "config_text", "output", "error")}, sort_keys=True)
        if key in seen:
            dropped["duplicate-build"] += 1
            continue
        seen.add(key)
        kept.append(k)
suite = {}
try:
    text = open(tap, encoding="utf-8", errors="replace").read()
    suite = {"passed": len(re.findall(r"^ok ", text, re.M)), "failed": len(re.findall(r"^not ok ", text, re.M))}
except OSError as e:
    suite = {"error": str(e)}
os.makedirs(out, exist_ok=True)
json.dump({"suite": "eleventy", "version": version, "builds": kept}, open(os.path.join(out, "eleventy.json"), "w"), indent=1)
summary = {"version": version, "kept": len(kept), "dropped": sum(dropped.values()), "dropped_by_reason": dict(dropped), "suite": suite}
json.dump(summary, open(os.path.join(out, "summary.json"), "w"), indent=1)
print(json.dumps(summary, indent=1))
