module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("dollarp1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g, get n() { return { $x: 'hi', $k: 1 }; } }; });
    c.addCollection("dollarp2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
