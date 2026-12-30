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
G = "date: git Last Modified\n"
gitd = {"b.liquid": page("l.md", G), "c.liquid": page("m.liquid", G), "d.md": page("", G)}
H="../lib/h.mjs"
LH="lib/h.mjs"
IMP="import h from \"../lib/h.mjs\";\nexport default (d) => h + d.content;\n"
HM={LH:"export default 'h';\n"}
CH={LH:"import './1.mjs';\nexport default 'h';\n", **{f"lib/{i}.mjs": f"import './{i+1}.mjs';\n" for i in range(1,8)}, "lib/8.mjs":"export default 1;\n"}
DT={"b.liquid": page("l.md"), "d.md": page(), "e.md": page()}
CD="module.exports = { k: 1 };\n"
MD="import h from './lib/h.mjs';\nexport default { k: h };\n"
a={"a.liquid": page(M)}
def lay(name,src): return {I+name: src}
CASES = {
 "known-undated": {**undated, "a.liquid": page(J), **lay(J,CJS)},
 "esm-undated": {**undated, **a, **lay(M,ESM)},
 "import-undated": {**undated, **a, **lay(M,IMP), **HM},
 "chain-undated": {**undated, **a, **lay(M,IMP), **CH},
 "timer-undated": {**undated, **a, **lay(M,SLEEP+ESM)},
 "import-cjsdata": {**DT, **a, **lay(M,IMP), **HM, "e.11tydata.js": CD},
 "known-chaindata": {**DT, **a, **lay(M,ESM), **CH, "e.11tydata.mjs": MD},
 "import-chaindata": {**DT, **a, **lay(M,"import h from '../lib/8.mjs';\n"+ESM), **CH, "e.11tydata.mjs": MD},
 "chain-chaindata": {**DT, **a, **lay(M,IMP), **CH, "e.11tydata.mjs": MD},
 "chain-owndata": {**DT, **a, "a2.md": page(M), **lay(M,IMP), **CH, "a2.11tydata.js": CD},
 "known-timerdata": {**DT, **a, **lay(M,ESM), "e.11tydata.mjs": SLEEP+"export default { k: 1 };\n"},
 "import-timerdata": {**DT, **a, **lay(M,IMP), **HM, "e.11tydata.mjs": SLEEP+"export default { k: 1 };\n"},
 "timer-globaldata": {**undated, **dated, **a, **lay(M,SLEEP+ESM), "_data/g.js": "module.exports = async () => 1;\n"},
 "deepdir-chain": {"a.liquid": page(M), "x/y/e.md": page("m.liquid"), "d.md": page(), **lay(M,IMP), **CH},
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
    if name.endswith("-git"):
        for c in (["init", "-q"], ["add", "-A", "-f"], ["-c", "user.name=p", "-c", "user.email=p@example.com", "commit", "-qm", "x"]):
            subprocess.run(["git", *c], cwd=root, check=True)
    r = subprocess.run(cmd, cwd=root, capture_output=True, text=True)
    try: return " ".join(p[2:] for p in open(os.path.join(root, "_site/list.txt")).read().split())
    except OSError: return "NONE " + (r.stdout + r.stderr)[-500:].replace("\n", " | ")
with ThreadPoolExecutor(2) as pool:
    got = {name: [pool.submit(build, name, n) for n in range(builds)] for name in CASES}
    for name, futures in got.items():
        for order, n in collections.Counter(f.result() for f in futures).most_common(4):
            print(f"{name:18} {n:2}x {order}", flush=True)
