module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; const o={v:1};
    c.addCollection("objmut1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { o, get n() { return o.v; } }; });
    c.addCollection("objmut2", () => { o.v=2; return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
