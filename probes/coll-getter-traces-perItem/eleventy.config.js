module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("perItem1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return g.map((p) => ({ p, get title() { return p.data.title; }, get url() { return p.url; } })); });
    c.addCollection("perItem2", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
