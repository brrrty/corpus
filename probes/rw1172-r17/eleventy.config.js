module.exports = function (c) {
  c.addCollection("every", (api) => api.getAllSorted());
  c.addCollection("cats", () => ["a", "b"]);
  c.addCollection("reds", (api) => api.getFilteredByTag("Red"));
  c.addFilter("urls", (l) => (Array.isArray(l) ? l.map((p) => (p && p.url) || String(p)).join(",") : String(l)));
  return { dir: { input: "src" } };
};
