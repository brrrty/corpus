module.exports = (c) => {
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
  c.addLiquidTag("add", () => ({ parse(t) { this.k = t.args.trim(); }, render(ctx) { ctx.environments[this.k] = (ctx.environments[this.k] ?? "") + "+"; return ""; } }));
};
