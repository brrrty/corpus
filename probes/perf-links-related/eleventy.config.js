module.exports = function (c) {
  for (let q = 0; q < 1; q++) c.addCollection("posts" + q, (col) => { const l = col.getFilteredByGlob("src/p/*"); l.forEach((p, i) => { p.data.related = l.slice(i, i + 10); }); return l; });
  c.addFilter("n", (l) => l.length);
  return { dir: { input: "src" } };
};
