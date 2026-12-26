const seen = {};
module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("show", (l) => l.join());
  c.addShortcode("sc", function () { return this.ctx.collections.post.map((p) => p.data.title).join(); }); c.addLiquidFilter("cx", function () { return this.context.getSync(["collections"]).post.map((p) => p.data.title).join(); });
  return { dir: { input: "src" } };
};
