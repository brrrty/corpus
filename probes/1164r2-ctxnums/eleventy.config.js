const seen = {};
module.exports = (c) => {
  c.addFilter("byRank", (l) => l.sort((a, b) => b.data.rank - a.data.rank));
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("show", (l) => l.join());
  c.addFilter("cn", function () { return this.ctx.nums.list.join(); }); c.addFilter("cs", function () { return this.ctx.nums.list.sort().join(); });
  return { dir: { input: "src" } };
};
