module.exports = function (c) {
  c.addCollection("cats", () => ["a", "b"]);
  c.addCollection("every", (api) => api.getAllSorted());
  c.addFilter("names", (o) => Object.keys(o).join(","));
  c.addFilter("urls", (l) => (Array.isArray(l) ? l.map((p) => (p && p.url) || String(p)).join(",") : String(l)));
  return { dir: { input: "src" } };
};
