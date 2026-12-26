module.exports = (c) => {
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
  c.addLiquidTag("add", () => ({ parse(t) { this.k = t.args.trim(); }, render(ctx) { ctx.environments[this.k] = (ctx.environments[this.k] ?? "") + "+"; return ""; } }));

  c.addFilter("ttl", function (x) { return this.ctx?.title + "/" + this.ctx?.zed; });
  c.addShortcode("sc", function () { return this.ctx?.title + "/" + this.ctx?.environments?.title; });
  c.addCollection("mine", (api) => api.getAll().filter((p) => p.data.title));
  c.addFilter("titles", (list) => list.map((p) => p.data.title).join());
};
