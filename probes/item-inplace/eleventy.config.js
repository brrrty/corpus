module.exports = function (c) {
  c.addCollection("one", (col) => { const l = col.getFilteredByGlob("src/p/*.md"); l.forEach((p, i) => { p.data.related = { items: l.slice(0, i), count: i }; }); return l; });
  c.addCollection("two", (col) => { const l = col.getFilteredByGlob("src/p/*.md"); l.forEach((p) => { p.data.related.count += 10; p.data.related.items.push(p); }); return l; });
  return { dir: { input: "src" } };
};
