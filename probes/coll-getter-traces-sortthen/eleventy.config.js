module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("sortthen1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return desc(g); } }; });
    c.addCollection("sortthen2", () => { return g.slice(0,1); });
    c.addCollection("sortthen3", () => { return g.slice().reverse(); });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
