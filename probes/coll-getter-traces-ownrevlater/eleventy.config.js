module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; const own=['x','y','z'];
    c.addCollection("ownrevlater1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { return own.reverse(); } }; });
    c.addCollection("ownrevlater2", () => { return []; });
    c.addCollection("ownrevlater3", () => { return own.slice(); });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
