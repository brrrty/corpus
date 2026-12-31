module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; let h;
    c.addCollection("copyrev1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { get l() { h ??= g.slice(); return h.reverse(); } }; });
    c.addCollection("copyrev2", () => { return []; });
    c.addCollection("copyrev3", () => { return h ? h.slice() : []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
