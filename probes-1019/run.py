"""How 11ty orders pages with JavaScript layouts: original fixtures, each built many times.
usage: python3 run.py ELEVENTY_DIR BUILDS WORK KIND"""
import collections, json, os, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
tool, builds, work = os.path.abspath(sys.argv[1]), int(sys.argv[2]), os.path.abspath(sys.argv[3])
CLI = next(p for p in (os.path.join(tool, n) for n in ("cmd.cjs", "cmd.js")) if os.path.exists(p))
CJS = "module.exports = (data) => '<j>' + data.content + '</j>';\n"
ESM = "export default (data) => '<j>' + data.content + '</j>';\n"
# name -> (package type, extension, exports as a module)
KINDS = {"js": (None, "11ty.js", False), "js-commonjs": ("commonjs", "11ty.js", False),
         "js-module": ("module", "11ty.js", True), "js-detected": (None, "11ty.js", True),
         "cjs": (None, "11ty.cjs", False), "mjs": (None, "11ty.mjs", True)}
D = "date: 2020-01-01\n"

def page(layout="", date=D):
    return "---\n" + date + (f"layout: {layout}\n" if layout else "") + "---\nx\n"

def js(x, esm, parent=None):
    if not parent:
        return ESM if esm else CJS
    head = "export const data" if esm else "exports.data"
    fn = "export const render" if esm else "exports.render"
    return f"{head} = {{ layout: '{parent}' }};\n{fn} = (data) => data.content;\n"

def cases(x, esm):
    J, inc = f"j.{x}", "_includes/"
    text = {inc + "l.md": "<l>{{ content }}</l>\n", inc + "k.html": "<l>{{ content }}</l>\n",
            inc + "m.liquid": "---\nlayout: k.html\n---\n<l>{{ content }}</l>\n"}
    one = {inc + J: js(x, esm)}
    rest = {"b.liquid": page("l.md"), "c.liquid": page("m.liquid"), "d.md": page()}
    two = {**one, inc + f"i.{x}": js(x, esm)}
    big = "// " + "x" * 300000 + "\n"
    return {
        "single": {**text, **one, "a.liquid": page(J), **rest},
        "single-many": {**text, **one, "a.liquid": page(J), "a2.md": page(J), "a3.html": page(J), "e/a4.liquid": page(J), **rest},
        "spellings": {**text, **one, "a.liquid": page("j"), "a2.liquid": page(J), "a3.md": page("j"), **rest},
        "parent": {**text, **one, inc + "p.liquid": f"---\nlayout: {J}\n---\n<l>{{{{ content }}}}</l>\n",
                   inc + "q.md": f"---\nlayout: {J}\n---\n<l>{{{{ content }}}}</l>\n",
                   "a.liquid": page("q.md"), "a1.liquid": page("p.liquid"), "a2.liquid": page(J), "a3.liquid": page("q.md"), **rest},
        "js-chain": {**text, **one, inc + f"i.{x}": js(x, esm, J), "a.liquid": page(f"i.{x}"), "a2.liquid": page(J), "a3.md": page(f"i.{x}"), **rest},
        "text-above": {**text, inc + J: js(x, esm, "m.liquid"), "a.liquid": page(J), **rest},
        "two": {**text, **two, "a.liquid": page(J), "a1.liquid": page(f"i.{x}"), "a2.liquid": page(J), "a3.liquid": page(f"i.{x}"), **rest},
        "two-big-first": {**text, **two, inc + J: big + js(x, esm), "a.liquid": page(J), "a1.liquid": page(f"i.{x}"), "a2.liquid": page(J), **rest},
        "undated-others": {**text, **one, "a.liquid": page(J), "b.liquid": page("l.md", ""), "c.liquid": page("m.liquid", ""), "d.md": page("", ""), "e.md": page("", "")},
        "undated-own": {**text, **one, "a.liquid": page(J, ""), "a2.liquid": page(J), "a3.liquid": page(J, ""), **rest},
        "undated-all": {**text, **one, "a.liquid": page(J, ""), "a2.liquid": page(J, ""), "b.liquid": page("l.md", ""), "d.md": page("", "")},
        "config-loads-it": {**text, **one, "a.liquid": page(J), **rest, "LOADS": f"./_includes/{J}"},
        **({"deep": {**text, inc + J: "import h from './h1.mjs';\nexport default (d) => h + d.content;\n", inc + "h1.mjs": "export { default } from './h2.mjs';\n", inc + "h2.mjs": "import 'node:fs'; export { default } from './h3.mjs';\n", inc + "h3.mjs": "export default 'h';\n", "a.liquid": page(J), **rest},
            "tla": {**text, inc + J: "const h = await Promise.resolve('h');\nexport default (d) => h + d.content;\n", "a.liquid": page(J), **rest},
            "tla-disk": {**text, inc + J: "import fs from 'node:fs/promises';\nconst h = await fs.readFile('package.json', 'utf8');\nexport default (d) => h.length + d.content;\n", "a.liquid": page(J), **rest}} if esm else {}),
        "helper": {**text, inc + J: ("import h from './h.%s';\nexport default (d) => h + d.content;\n" % ("mjs" if x.endswith("mjs") else "js") if esm else "const h = require('./h.%s');\nmodule.exports = (d) => h + d.content;\n" % ("cjs" if x.endswith("cjs") else "js")),
                   inc + ("h.mjs" if x.endswith("mjs") else "h.cjs" if x.endswith("cjs") else "h.js"): "export default 'h';\n" if esm else "module.exports = 'h';\n", "a.liquid": page(J), **rest},
    }

def write(root, files, kind, esm):
    esm_config = kind == "module"
    loads = files.pop("LOADS", None)
    files["list.liquid"] = "---\n" + D + "eleventyExcludeFromCollections: true\npermalink: list.txt\n---\n{% for p in collections.inputs %}{{ p }} {% endfor %}"
    body = "(c) => { %s c.addCollection('inputs', (api) => api.getAll().map((p) => p.inputPath)); }"
    if esm:
        load = f"await import('{loads}');" if loads else ""
    else:
        load = f"require('{loads}');" if loads else ""
    fn = ("async " if esm and loads else "") + body % load
    files["eleventy.config.js"] = ("export default " if esm_config else "module.exports = ") + fn + ";\n"
    files["package.json"] = json.dumps({"name": "probe", **({"type": kind} if kind else {})})
    for rel, text in files.items():
        p = os.path.join(root, rel)
        os.makedirs(os.path.dirname(p), exist_ok=True)
        with open(p, "w") as f:
            f.write(text)

def build(root, n):
    out = os.path.join(root, f"_site{n}")
    r = subprocess.run(["node", CLI, f"--output=_site{n}", "--quiet"], cwd=root, capture_output=True, text=True)
    try:
        return " ".join(p[2:] for p in open(os.path.join(out, "list.txt")).read().split())
    except OSError:
        return "FAILED " + (r.stdout + r.stderr)[:200].replace("\n", " | ")

for kind, (typ, x, esm) in KINDS.items():
    if kind != sys.argv[4]:
        continue
    for name, files in cases(x, esm).items():
        root = os.path.join(work, kind, name)
        write(root, files, typ, esm)
        # The earlier outputs aren't inputs.
        with open(os.path.join(root, ".gitignore"), "w") as f:
            f.write("_site*\n")
        env = {**os.environ, "ELEVENTY_DIR": tool}
        ev = lambda: subprocess.run(["node", os.path.join(os.path.dirname(os.path.abspath(__file__)), "events.mjs"), root, "-v"], capture_output=True, text=True, env=env)
        first, second = ev(), ev()
        lines = [l for l in first.stdout.splitlines() if "getTemplateLayoutMap" not in l and "getData" not in l]
        print(f"== {kind} {name} steady={first.stdout == second.stdout} {first.stderr[:300]}")
        print("\n".join(lines), flush=True)
