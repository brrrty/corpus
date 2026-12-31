module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; let h;
    c.addCollection("pops1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return (h=[...g], { h, get l() { return h.length; } }); });
    c.addCollection("pops2", () => { h.pop(); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
