"""Review of brrrty#1487: original fixtures, each built several times.
usage: python3 run.py BUILDS WORK ELEVENTY_VERSION CMD..."""
import collections, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
builds, work, version, cmd = int(sys.argv[1]), os.path.abspath(sys.argv[2]), sys.argv[3], sys.argv[4:]
D = "date: 2020-01-01\n"
def page(layout="", date=D): return "---\n" + date + (f"layout: {layout}\n" if layout else "") + "---\nx\n"
I = "_includes/"
CJS = "module.exports = (data) => '<j>' + data.content + '</j>';\n"
ESM = "export default (data) => '<j>' + data.content + '</j>';\n"
SLEEP = "await new Promise((r) => setTimeout(r, 200));\n"
ASYNC = "module.exports = { data: async () => { " + SLEEP.strip() + " return { k: 1 }; }, render: (d) => d.content };\n"
text = {I+"l.md": "<l>{{ content }}</l>\n", I+"k.html": "<l>{{ content }}</l>\n",
        I+"m.liquid": "---\nlayout: k.html\n---\n<l>{{ content }}</l>\n"}
undated = {"b.liquid": page("l.md", ""), "c.liquid": page("m.liquid", ""), "d.md": page("", "")}
dated = {"b.liquid": page("l.md"), "c.liquid": page("m.liquid"), "d.md": page()}
M, J = "j.11ty.mjs", "j.11ty.js"
CASES = {
  "plain-undated": {I+J: CJS, "a.liquid": page(J), **undated},
  "import-undated": {I+M: "import h from '../lib/h.mjs';\nexport default (d) => h + d.content;\n", "lib/h.mjs": "export default 'h';\n", "a.liquid": page(M), **undated},
  "sleep-undated": {I+M: SLEEP + ESM, "a.liquid": page(M), **undated},
  "disk-undated": {I+M: "import fs from 'node:fs/promises';\nconst h = await fs.readFile('package.json', 'utf8');\nexport default (d) => h.length + d.content;\n", "a.liquid": page(M), **undated},
  "asyncdata-undated": {I+J: ASYNC, "a.liquid": page(J), **undated},
  "asyncdata-dated": {I+J: ASYNC, "a.liquid": page(J), **dated},
  "asyncdata-child": {I+J: ASYNC, I+"p.liquid": "---\nlayout: "+J+"\n---\n{{ content }}", "a.liquid": page("p.liquid"), **undated},
  "asyncdata-own": {I+J: ASYNC, "a.liquid": page(J, ""), "a2.liquid": page(J), **undated},
  "class": {I+J: "module.exports = class { data() { return { k: 1 }; } render(d) { return d.content; } };\n", "a.liquid": page(J), **dated},
  "dirdata": {I+J: CJS, "p/p.11tydata.js": "module.exports = { q: 1 };\n", "p/a.liquid": page(J), "p/b.liquid": page("l.md"), "p/c.liquid": page("m.liquid"), "e.liquid": page(J), "f.liquid": page("m.liquid")},
  "globaldata": {I+J: CJS, "_data/g.js": "module.exports = async () => ({ q: 1 });\n", "a.liquid": page(J), **dated},
  "alias": {I+J: CJS, "ALIAS": J, "a.liquid": page(J), "e.liquid": page("post"), **dated},
}
def write(root, files):
    files = {**text, **files}
    alias = files.pop("ALIAS", None)
    add = f"c.addLayoutAlias('post', '{alias}'); " if alias else ""
    files["eleventy.config.js"] = "module.exports = (c) => { " + add + "c.addCollection('inputs', (api) => api.getAll().map((p) => p.inputPath)); };\n"
    files["brrrty.config.rhai"] = 'config.set_js_config("node");\nconfig.set_js_data("node");\n'
    files["list.liquid"] = "---\n" + D + "eleventyExcludeFromCollections: true\npermalink: list.txt\n---\n{% for p in collections.inputs %}{{ p }} {% endfor %}"
    files["package.json"] = '{"name":"probe"}'
    files["node_modules/@11ty/eleventy/package.json"] = json.dumps({"name": "@11ty/eleventy", "version": version})
    for rel, t in files.items():
        p = os.path.join(root, rel); os.makedirs(os.path.dirname(p), exist_ok=True)
        open(p, "w").write(t)
def build(name, n):
    root = os.path.join(work, f"{name}-{n}"); write(root, CASES[name])
    r = subprocess.run(cmd, cwd=root, capture_output=True, text=True)
    try: return " ".join(p[2:] for p in open(os.path.join(root, "_site/list.txt")).read().split())
    except OSError: return "NONE " + (r.stdout + r.stderr)[-500:].replace("\n", " | ")
with ThreadPoolExecutor(2) as pool:
    got = {name: [pool.submit(build, name, n) for n in range(builds)] for name in CASES}
    for name, futures in got.items():
        for order, n in collections.Counter(f.result() for f in futures).most_common(4):
            print(f"{name:18} {n:2}x {order}", flush=True)
