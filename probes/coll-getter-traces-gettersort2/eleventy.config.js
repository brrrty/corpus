module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("gettersort21", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return g.sort((x, y) => x.date - y.date); }, p: g }; });
    c.addCollection("gettersort22", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
