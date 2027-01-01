module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; let r;
    c.addCollection("share1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (r = { get l() { return g; } }); });
    c.addCollection("share2", () => { desc(g); return r; });
    c.addCollection("share3", () => { g.reverse(); return { r }; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
