module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("liqmap1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get m() { return new Map(g.map((p) => [p.data.title, 1])); } }; });
    c.addCollection("liqmap2", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
