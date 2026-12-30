"""An original small site whose filters call helpers of the config's file."""
import os, sys
root = sys.argv[1]
def w(p, t):
    p = os.path.join(root, p); os.makedirs(os.path.dirname(p), exist_ok=True); open(p, "w").write(t)
w("package.json", '{"private":true}')
w("brrrty.config.rhai", 'config.set_js_config("node");\nconfig.set_js_data("node");\n')
w("eleventy.config.js", '''const up = (s) => String(s).toUpperCase();
const seen = new Set();
module.exports = function (c) {
  c.addFilter("shout", (s) => up(s) + "!");
  c.addFilter("note", (s) => { seen.add(s); return s; });
  c.addCollection("posts", (api) => api.getFilteredByGlob("posts/*.md").reverse());
};
''')
w("_includes/base.njk", '<!doctype html><title>{{ title | shout }}</title>{{ title | note }}\n{{ content | safe }}')
w("index.njk", '---\nlayout: base.njk\ntitle: Home\n---\n{% for p in collections.posts %}{{ p.url }} {% endfor %}')
for i in range(40):
    w(f"posts/p{i:02}.md", f"---\nlayout: base.njk\ntitle: Post {i}\ndate: 2025-01-{i % 28 + 1:02}\n---\n# Hi {i}\n\n" + "some text " * 60 + "\n")
