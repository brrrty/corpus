#!/usr/bin/env python3
"""Merge the shims' JSONL into <engine>.json and add this engine's counts to summary.json.
usage: collect.py <engine> <records-dir> <suite-results.json> <out-dir> <suite-version>"""
import collections, glob, json, os, sys

engine, rec_dir, suite_json, out, version = sys.argv[1:6]
kept, dropped = [], collections.Counter()
for f in sorted(glob.glob(os.path.join(rec_dir, "*.jsonl"))):
    for line in open(f, encoding="utf-8"):
        try:
            r = json.loads(line)
        except ValueError:
            dropped["unparsable-record"] += 1
            continue
        if "kept" in r:
            k = r["kept"]
            k["from"] = r.get("where")
            kept.append(k)
        else:
            dropped[r.get("dropped", "unknown")] += 1

suite = {}
try:
    text = open(suite_json, encoding="utf-8").read()
    if not text.lstrip().startswith("{") or '"stats"' in text[:20000] and not text.startswith("{"):
        # mocha's json reporter shares stdout with test output: take the report object.
        i = text.rindex('{\n  "stats"')
        text = text[i:]
    s = json.JSONDecoder().raw_decode(text)[0]
    if "numTotalTests" in s:  # jest
        suite = {"total": s["numTotalTests"], "passed": s["numPassedTests"], "failed": s["numFailedTests"], "pending": s.get("numPendingTests", 0)}
    else:  # mocha json reporter
        st = s["stats"]
        suite = {"total": st["tests"], "passed": st["passes"], "failed": st["failures"], "pending": st["pending"]}
except Exception as e:
    suite = {"error": f"no suite totals: {e}"}

os.makedirs(out, exist_ok=True)
json.dump({"engine": engine, "version": version, "cases": kept}, open(os.path.join(out, f"{engine}.json"), "w"), indent=1, ensure_ascii=False)
sp = os.path.join(out, "summary.json")
summary = json.load(open(sp)) if os.path.exists(sp) else {}
summary[engine] = {"version": version, "kept": len(kept), "dropped": sum(dropped.values()), "dropped_by_reason": dict(dropped), "suite": suite}
json.dump(summary, open(sp, "w"), indent=1)
print(json.dumps(summary[engine], indent=1))
