module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("recent1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return desc(g).slice(0,2); } }; });
    c.addCollection("recent2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
