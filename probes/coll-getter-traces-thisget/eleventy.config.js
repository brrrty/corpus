module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("thisget1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g, get n() { return this.l.length; }, get f() { return this.l[0].data.title; } }; });
    c.addCollection("thisget2", () => { desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
