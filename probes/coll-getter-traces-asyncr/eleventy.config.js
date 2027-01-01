module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("asyncr1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return Promise.resolve({ get l() { return g; } }); });
    c.addCollection("asyncr2", async () => { await 1; desc(g); return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
