// A getter that gives a list only after a later callback, which a third one then reverses, and a
// getter's value changed twice (brrrty/brrrty#967).
module.exports = (c) => {
  let g = [], n = 0;
  c.addCollection("d1", () => ({ get l() { return g; }, get first() { return n; } }));
  c.addCollection("d2", (col) => { n = 5; g = col.getFilteredByGlob("src/p/*.md"); return []; });
  c.addCollection("d3", () => { n = 6; g.reverse(); return []; });
  c.addCollection("d4", () => []);
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
