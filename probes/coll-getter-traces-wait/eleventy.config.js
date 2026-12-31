module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("wait1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g, get w() { const s=Date.now(); while (Date.now() - s < 5); return 1; } }; });
    c.addCollection("wait2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
