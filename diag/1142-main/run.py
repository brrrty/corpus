import collections, concurrent.futures, itertools, json, os, subprocess
tmp = os.environ["RUNNER_TEMP"]; tool = f"{tmp}/tool/node_modules/@11ty/eleventy"
p = f"{tool}/src/Util/Require.js"; s = open(p).read(); a = "promise = import(urlPath);"
assert s.count(a) == 1
s = s.replace(a, """promise = urlPath.includes(".11tydata.")
  ? new Promise((r) => setTimeout(r, __slow[Object.keys(__slow).find((k) => urlPath.includes(k))] || 0)).then(() => import(urlPath))
  : import(urlPath);""")
open(p, "w").write('const __slow = JSON.parse(process.env.SLOW || "{}");\n' + s)
fs = [f"/s{n}.11tydata.mjs" for n in range(5)]
jobs = [(o, e) for o in itertools.permutations(range(5)) for e in (1, 2, 3)]
def one(job):
    n, (order, early) = job
    slow = {fs[f]: max(0, at + 1 - early) * 70 for at, f in enumerate(order)}
    r = subprocess.run(["node", f"{tool}/cmd.cjs", "--quiet", f"--output={tmp}/b/{n}"], cwd=f"{tmp}/sites/tie", env={**os.environ, "SLOW": json.dumps(slow)}, capture_output=True, text=True)
    f = f"{tmp}/b/{n}/show/index.html"
    return (order, early), open(f).read().strip() if os.path.exists(f) else "MISSING " + r.stderr[-300:]
seen = collections.defaultdict(list)
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    for job, v in pool.map(one, enumerate(jobs)): seen[v].append(job)
for v, j in seen.items(): print(len(j), repr(v), "e.g.", j[0])
