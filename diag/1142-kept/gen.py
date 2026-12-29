# Original fixtures for brrrty#1142: a menu whose pages tie within each folder, and a page per tied
# pair that shows which of the two comes first.
import os, random, sys, itertools
out = sys.argv[1]
CONFIG = """export default function (c) {
  c.addCollection('menu', (api) => api.getAll().filter((p) => p.data.menu && p.data.order));
  c.addFilter('byOrder', (list) => [...list].sort((a, b) => a.data.order - b.data.order).map((p) => p.url));
  return { dir: { input: 'src' } };
}
"""
def put(path, text):
    os.makedirs(os.path.dirname(path), exist_ok=True); open(path, "w").write(text)
def site(name, folders):
    d = f"{out}/{name}"
    put(f"{d}/package.json", '{ "type": "module" }\n')
    put(f"{d}/eleventy.config.mjs", CONFIG)
    put(f"{d}/brrrty.config.rhai", 'config.set_js_config("node");\nconfig.set_js_data("node");\n')
    for n, (f, pages) in enumerate(folders.items(), 1):
        put(f"{d}/src/{f}/{f}.11tydata.mjs", "export default { menu: true };\n")
        for p, tags in pages.items():
            t = f"tags: [{', '.join(tags)}]\n" if tags else ""
            put(f"{d}/src/{f}/{p}.njk", f"---\ndate: 2024-01-01\norder: {n}\n{t}---\nx")
        for a, b in itertools.combinations(pages, 2):
            put(f"{d}/src/pair-{f}-{a}-{b}.njk", f"---\ndate: 2024-01-01\n---\n{{% for u in collections.menu | byOrder %}}{{% if u == '/{f}/{a}/' or u == '/{f}/{b}/' %}}{{{{ u }}}} {{% endif %}}{{% endfor %}}")
site("kept", {"a": {1: ["t"], 2: ["own-a"]}, **{f: {1: ["own-c" if f == "c" else "t"]} for f in "bcdef"}})
site("swaps", {"a": {1: ["own-a"], 2: ["t"]}, **{f: {1: ["own-c" if f == "c" else "t"]} for f in "bcdef"}})
random.seed(1142)
for n in range(10):
    folders = {}
    for f in "abcdefg"[: random.choice([5, 6, 7])]:
        pages = {}
        for p in range(1, 2 + random.choice([1, 1, 2]) ):
            own = [f"{f}-{p}"] if random.random() < .5 else []
            pages[p] = own + random.sample(["t", "u", "v"], random.choice([0, 0, 1, 1, 2]))
            random.shuffle(pages[p])
        folders[f] = pages
    site(f"r{n}", folders)
