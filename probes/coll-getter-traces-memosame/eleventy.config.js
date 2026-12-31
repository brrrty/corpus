module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; let k;
    c.addCollection("memosame1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return k ??= g.slice(1); } }; });
    c.addCollection("memosame2", () => { return []; });
    c.addCollection("memosame3", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
