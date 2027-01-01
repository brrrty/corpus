module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("refpart1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return g.slice(); }, s: new Set([1]) }; });
    c.addCollection("refpart2", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
