module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("content1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return g.map((p) => ({ get c() { return p.templateContent; } })); });
    c.addCollection("content2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
