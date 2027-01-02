module.exports = (c) => {
  c.addCollection("d1", (col) => { const g = col.getFilteredByGlob("src/p/*.md"); return { posts: g, n: 4, get newest() { return g.reverse(); } }; });
  c.addCollection("d2", (col) => [1,2].map((i) => { const g = col.getFilteredByGlob("src/p/*.md"); return { year: i, posts: g, get newest() { return g.reverse(); } }; }));
  const T = (l) => l.map((p) => p.data.title).join("");
  c.addFilter("t", T);
  c.addFilter("cnt", (d) => d.posts.length);
  c.addFilter("ps", (d) => T(d.posts));
  c.addFilter("nw", (d) => T(d.newest));
  c.addFilter("nw2", (d) => T(d.newest) + T(d.newest));
  c.addFilter("ctxn", function () { return this.ctx ? T(this.ctx.collections.d1.posts) : "noctx"; });
  c.addShortcode("sc", (d) => T(d.posts));
  return { dir: { input: "src" } };
};
