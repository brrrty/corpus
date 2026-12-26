module.exports = function (c) {
  c.addCollection("posts", (api) => api.getFilteredByGlob("./src/posts/*.md"));
  c.addCollection("cats", () => ["a", "b"]);
  c.addFilter("names", (o) => (o && typeof o === "object" ? Object.keys(o).join(",") : String(o)));
  c.addFilter("urls", (l) => (Array.isArray(l) ? l.map((p) => (p && p.url) || String(p)).join(",") : String(l)));
  c.addFilter("flip", (l) => (Array.isArray(l) ? l.reverse().map((p) => p.url).join(",") : String(l)));
  c.addFilter("titles", (l) => (Array.isArray(l) ? l.map((p) => p.data && p.data.title).join(",") : String(l)));
  c.addFilter("body", (l) => (Array.isArray(l) ? l.map((p) => { try { return String(p.templateContent).trim(); } catch (e) { return "ERR"; } }).join(",") : String(l)));
  c.addFilter("slugme", (s) => String(s).toLowerCase());
  return { dir: { input: "src" } };
};
