module.exports = (c) => {
  const desc = (l) => l.sort((x, y) => (x.data.title < y.data.title ? 1 : -1));
  { let g; let v=1;
    c.addCollection("setterdef1", (col) => { g = col.getFilteredByGlob("src/p/*.md"); return Object.defineProperties({}, { a: { enumerable: true, get() { return v; }, set(x) { v = x; } } }); });
    c.addCollection("setterdef2", () => { v=2; return []; });
  }
  c.addFilter("t", (l) => l.map((p) => p.data.title).join(""));
  return { dir: { input: "src" } };
};
