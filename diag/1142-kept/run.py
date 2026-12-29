import collections, concurrent.futures, glob, json, os, random, subprocess
tmp = os.environ["RUNNER_TEMP"]
tool = f"{tmp}/tool/node_modules/@11ty/eleventy"
p = f"{tool}/src/Util/Require.js"
s = open(p).read()
a = "promise = import(urlPath);"
assert s.count(a) == 1
s = s.replace(a, """promise = urlPath.includes(".11tydata.")
  ? new Promise((r) => setTimeout(r, __slow[Object.keys(__slow).find((k) => urlPath.includes(k))] || 0)).then(() => import(urlPath))
  : import(urlPath);""")
open(p, "w").write('const __slow = JSON.parse(process.env.SLOW || "{}");\n' + s)
ours = json.load(open("diag/1142-kept/brrrty.json"))
random.seed(7)
jobs = []
for site in ours:
    fs = sorted(f"/{os.path.basename(f)}" for f in glob.glob(f"{tmp}/sites/{site}/src/*/*.11tydata.mjs"))
    ways = [{}] + [{g: 250 for g in fs if g != f} for f in fs] + [{f: 250 for f in [g]} for g in fs]
    ways += [{f: t * 60 for t, f in enumerate(random.sample(fs, len(fs)))} for _ in range(30)]
    jobs += [(site, n, w) for n, w in enumerate(ways)]
def one(job):
    site, n, slow = job
    to = f"{tmp}/built/{site}-{n}"
    r = subprocess.run(["node", f"{tool}/cmd.cjs", "--quiet", f"--output={to}"], cwd=f"{tmp}/sites/{site}", env={**os.environ, "SLOW": json.dumps(slow)}, capture_output=True, text=True)
    pages = {k: open(f"{to}/{k}/index.html").read().strip() if os.path.exists(f"{to}/{k}/index.html") else "MISSING " + r.stderr[-200:] for k in ours[site]}
    return site, pages
seen = collections.defaultdict(set)
with concurrent.futures.ThreadPoolExecutor(6) as pool:
    for site, pages in pool.map(one, jobs):
        for k, v in pages.items(): seen[site, k].add(v)
n = collections.Counter()
for (site, k), values in sorted(seen.items()):
    mine = ours[site][k]
    what = ("written" if mine is not None else "refused") + (" fixed" if len(values) == 1 else " SWAPS")
    if mine is not None and values != {mine}: what += " WRONG"
    n[what] += 1
    print(what, site, k, mine, sorted(values))
print(len(jobs), "builds", dict(n))
