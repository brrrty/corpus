module.exports = function (c) {
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
  c.addLiquidTag("add", () => ({ parse(t) { this.k = t.args; }, render(ctx) { ctx.environments[this.k] = (ctx.environments[this.k] ?? "") + "+"; return ""; } }));
  let n = 0; c.addLiquidTag("count", () => ({ render() { return "#" + ++n; } }));
  c.addLiquidTag("own", () => ({ render() { this.n = (this.n || 0) + 1; return "o" + this.n; } }));
  c.addLiquidTag("hi", () => ({ render: () => "HI" }));

  c.addLiquidTag("tryc", () => ({ render(ctx) { let g; try { g = ctx.environments.collections.t[0].templateContent; } catch (e) { g = "caught"; } ctx.environments.got = g; return ""; } }));
  return { dir: { input: 'src' } };
};
