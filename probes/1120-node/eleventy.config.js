module.exports = (c) => {
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
  c.addLiquidTag("putundef", () => ({ parse(t) { this.k = t.args; }, render(ctx) { ctx.environments[this.k] = undefined; return ""; } }));
  c.addLiquidTag("del", () => ({ parse(t) { this.k = t.args; }, render(ctx) { delete ctx.environments[this.k]; return ""; } }));
  c.addLiquidTag("hi", () => ({ render: () => "HI" }));
  c.addFilter("firsttitle", (l) => l[0].data.title);
  c.addLiquidTag("readall", () => ({ render: (ctx) => String(ctx.environments.collections.t.map((p) => p.data.title)) }));
};
