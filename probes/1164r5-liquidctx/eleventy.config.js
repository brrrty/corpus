
module.exports = function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addLiquidFilter("viactx", function () { return this.context.get(["collections", "post"]).map((p) => p.data.title).join(); }); c.addLiquidShortcode("viasc", function () { return this.ctx ? this.ctx.collections.post.map((p) => p.data.title).join() : "none"; });
  return { dir: { input: "src" } };
};
