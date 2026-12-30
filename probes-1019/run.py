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
    V = (lambda body, data: f"export const data = {data};\nexport const render = {body};\n") if esm else (lambda body, data: f"exports.data = {data};\nexports.render = {body};\n")
    R = "(d) => d.content"
    C = "class { data() { return { k: 1 }; } render(d) { return d.content; } }"
    one_of = lambda t, **more: {**text, inc + J: t, "a.liquid": page(J), **{inc + k.replace("_", "."): v for k, v in more.items()}, **rest}
    out = {
        "single": one_of(js(x, esm)),
        "data-object": one_of(V(R, "{ k: 1 }")),
        "data-function": one_of(V(R, "() => ({ k: 1 })")),
        "data-async": one_of(V(R, "async () => ({ k: 1 })")),
        "data-promise": one_of(V(R, "Promise.resolve({ k: 1 })")),
        "class": one_of(("export default " if esm else "module.exports = ") + C + ";\n"),
        "async-render": one_of(("export default " if esm else "module.exports = ") + "async (d) => d.content;\n"),
    }
    if esm:
        out |= {
            "builtin": one_of("import fs from 'node:fs';\nexport default (d) => typeof fs + d.content;\n"),
            "bare-builtin": one_of("import fs from 'fs';\nexport default (d) => typeof fs + d.content;\n"),
            "helper": one_of("import h from './h.mjs';\nexport default (d) => h + d.content;\n", h_mjs="export default 'h';\n"),
            "cjs-helper": one_of("import h from './h.cjs';\nexport default (d) => h + d.content;\n", h_cjs="module.exports = 'h';\n"),
            "two-helpers": one_of("import h from './h.mjs';\nimport g from './g.mjs';\nexport default (d) => h + g + d.content;\n", h_mjs="export default 'h';\n", g_mjs="export default 'h';\n"),
            "dynamic": one_of("export default async (d) => (await import('./h.mjs')).default + d.content;\n", h_mjs="export default 'h';\n"),
        }
    return out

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
