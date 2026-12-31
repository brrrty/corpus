module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("liqlatersort1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return g; } }; });
    c.addCollection("liqlatersort2", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
