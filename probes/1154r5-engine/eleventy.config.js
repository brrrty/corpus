module.exports = function (c) {
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
  c.addLiquidTag("add", () => ({ parse(t) { this.k = t.args; }, render(ctx) { ctx.environments[this.k] = (ctx.environments[this.k] ?? "") + "+"; return ""; } }));
  let n = 0; c.addLiquidTag("count", () => ({ render() { return "#" + ++n; } }));
  c.addLiquidTag("own", () => ({ render() { this.n = (this.n || 0) + 1; return "o" + this.n; } }));
  c.addLiquidTag("hi", () => ({ render: () => "HI" }));

  c.addLiquidTag("sete", () => ({ parse(t) { this.v = t.args; }, render() { this.liquid.kept = this.v; return ""; } }));
  c.addLiquidTag("gete", () => ({ render() { return "[" + this.liquid.kept + "]"; } }));
  return { dir: { input: 'src' } };
};
