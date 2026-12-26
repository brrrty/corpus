module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("ctx", function () { return this.ctx?.collections?.post.map((p) => p.data.title).join() ?? "n"; }); c.addShortcode("sc", function () { return this.ctx.collections.post.map((p) => p.data.title).join(); });
  return { dir: { input: "src" } };
};
