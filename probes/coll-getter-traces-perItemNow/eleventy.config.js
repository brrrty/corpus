module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("perItemNow1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return g.map((p) => ({ p, get old() { return p.date < Date.now(); } })); });
    c.addCollection("perItemNow2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
