module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("liquidloop1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { posts: g, get newest() { return g.reverse(); } }; });
    c.addCollection("liquidloop2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
