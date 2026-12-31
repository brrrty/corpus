module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("refpartg1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g, get n() { return 1; }, s: new Set([1]) }; });
    c.addCollection("refpartg2", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
