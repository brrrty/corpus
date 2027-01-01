module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; let i=0;
    c.addCollection("counthid1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { i++; return g; } }; });
    c.addCollection("counthid2", () => { return []; });
    c.addCollection("counthid3", () => { return { d: i > 100 }; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
