module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("tagsrev1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { p: g, get l() { return g[0].data.list.reverse(); } }; });
    c.addCollection("tagsrev2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
