module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; 
    c.addCollection("datenow1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return { l: g, get y() { return new Date().getFullYear() > 2000; }, get z() { return new Date(Date.now()).getTime() > 5; } }; });
    c.addCollection("datenow2", () => { return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
