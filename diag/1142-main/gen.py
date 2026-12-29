import os, sys
d = sys.argv[1] + "/tie"
def put(p, t):
    p = f"{d}/{p}"; os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w").write(t)
put("package.json", '{ "type": "module" }\n')
put("brrrty.config.rhai", 'config.set_js_config("node");\nconfig.set_js_data("node");\n')
# The two pages that swap tie; the callback sorts by `order`.
put("eleventy.config.mjs", """export default function (c) {
  c.addCollection('listed', (api) => api.getAll().filter((p) => p.data.order).sort((a, b) => a.data.order - b.data.order));
  return { dir: { input: 'src' } };
}
""")
put("src/_includes/base.njk", "{{ content | safe }}")
put("src/_includes/post.liquid", "---\nlayout: base.njk\n---\n{{ content }}")
pages = {"s0/0.md": ([], "base.njk"), "s1/0.njk": ([], "base.njk"), "s2/0.liquid": (["w", "t"], "post.liquid"), "s2/sub/1.liquid": (["x"], "post.liquid"), "s3/0.md": (["t", "x"], None), "s3/1.html": (["x", "t"], "post.liquid"), "s4/0.md": (["v"], None), "s4/1.md": (["x", "u"], None)}
for p, (tags, layout) in pages.items():
    order = "order: 1\n" if p in ("s2/sub/1.liquid", "s3/1.html") else ""
    pag = "pagination: { data: collections.w, size: 1, alias: q }\npermalink: /s3/0/{{ pagination.pageNumber }}/\n" if p == "s3/0.md" else ""
    lay = f"layout: {layout}\n" if layout else ""
    put(f"src/{p}", f"---\ndate: 2024-01-01\n{order}{lay}{pag}tags: [{', '.join(tags)}]\n---\nx\n")
put("src/s0/sub/1.njk", "---\ndate: 2024-01-01\n---\nx")
for s in range(5): put(f"src/s{s}/s{s}.11tydata.mjs", "export default {};\n")
put("src/s0/sub/sub.11tydata.json", "{}\n")
put("src/show.njk", "---\ndate: 2024-01-01\n---\n{% for p in collections.listed %}{{ p.url }} {% endfor %}")
