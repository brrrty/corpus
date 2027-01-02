"""Medians, in ms, of what each step before a site's first page takes, for 11ty and for two Brrrty binaries."""
import os, re, statistics as st, subprocess, sys, time

site, before, after = sys.argv[1:4]
N = 11
env = {**os.environ, "SOURCE_DATE_EPOCH": "1700000000"}

def timed(cmd, extra=None):
    took = []
    for i in range(N + 1):
        t = time.perf_counter()
        p = subprocess.run(cmd, cwd=site, env={**env, **(extra or {})}, capture_output=True, text=True)
        if i:
            took.append((time.perf_counter() - t) * 1000)
    if p.returncode:
        print("exit", p.returncode, cmd, p.stderr[-300:])
    return st.median(took), p.stderr

rows = [("node -e 0", timed(["node", "-e", "0"])[0])]
rows.append(("node, loading @11ty/eleventy", timed(["node", "--input-type=module", "-e", "await import('@11ty/eleventy')"])[0]))
config = next(c for c in (".eleventy.js", "eleventy.config.js", "eleventy.config.mjs", "eleventy.config.cjs") if os.path.exists(f"{site}/{c}"))
rows.append((f"node, loading {config}", timed(["node", "--input-type=module", "-e", f"await import(process.cwd() + '/{config}')"])[0]))
rows.append(("11ty, whole build", timed(["npx", "--no-install", "eleventy", "--quiet"])[0]))
cmd = os.path.realpath(f"{site}/node_modules/.bin/eleventy")
rows.append(("11ty, whole build, without npx", timed(["node", cmd, "--quiet"])[0]))
for name, brrrty in (("before", before), ("after", after)):
    out = ["--output", os.environ["RUNNER_TEMP"] + "/out"]
    for what, flags in (("--no-order-check", ["--no-order-check"]), ("order check on", ["--order-check"])):
        rows.append((f"Brrrty {name}, whole build, {what}", timed([brrrty, "build", "--quiet", *flags, *out])[0]))
    steps = {}
    for _ in range(N):
        p = subprocess.run([brrrty, "build", "--quiet", "--no-order-check", *out], cwd=site, env={**env, "BRRRTY_JS_TRACE": "1"}, capture_output=True, text=True)
        for l in p.stderr.splitlines():
            m = re.match(r"brrrty: phase: (.*) at (\d+) ms", l) or re.match(r"note: (looked ahead of the config|the config's files loaded|the config and its plugins ran|Node and the worker were ready) in (\d+) ms", l)
            if m:
                steps.setdefault(m[1], []).append(int(m[2]))
    rows += [(f"  {name}: {k}", st.median(v)) for k, v in steps.items()]
for k, v in rows:
    print(f"{k:60} {v:7.0f}")

for _ in range(3):
    p = subprocess.run([after, "build", "--quiet", "--no-order-check", "--output", os.environ["RUNNER_TEMP"] + "/out"], cwd=site, env={**env, "BRRRTY_JS_TRACE": "1"}, capture_output=True, text=True)
    print("--- trace")
    print("\n".join(l for l in p.stderr.splitlines() if re.match(r"(brrrty: phase|note:)", l)))
