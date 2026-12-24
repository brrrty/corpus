module.exports = function (c) {
  for (let q = 0; q < 40; q++) c.addCollection("posts" + q, (col) => { const l = col.getFilteredByGlob("src/p/*"); l.forEach((p, i) => { p.data.prevPost = l[i-1]; p.data.nextPost = l[i+1]; }); return l; });
  c.addFilter("n", (l) => l.length);
  return { dir: { input: "src" } };
};
