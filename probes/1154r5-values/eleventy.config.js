module.exports = function (c) {
  c.addLiquidTag("put", () => ({ parse(t) { [this.k, this.v] = t.args.split(" "); }, render(ctx) { ctx.environments[this.k] = this.v; return ""; } }));
  c.addLiquidTag("add", () => ({ parse(t) { this.k = t.args; }, render(ctx) { ctx.environments[this.k] = (ctx.environments[this.k] ?? "") + "+"; return ""; } }));
  let n = 0; c.addLiquidTag("count", () => ({ render() { return "#" + ++n; } }));
  c.addLiquidTag("own", () => ({ render() { this.n = (this.n || 0) + 1; return "o" + this.n; } }));
  c.addLiquidTag("hi", () => ({ render: () => "HI" }));

  class K { constructor() { this.x = 5; } }
  c.addLiquidTag("vals", () => ({ render(ctx) { const e = ctx.environments; e.d = new Date(Date.UTC(2020, 1, 3, 12)); e.arr = [1, "b", null, 2]; e.o = { a: { b: "deep" } }; e.nul = null; e.un = undefined; e.num = 1.5; e.k = new K(); e.f = (x) => x * 2; e.self = { o: e.o }; e.zero = -0; e.nan = NaN; return ""; } }));
  return { dir: { input: 'src' } };
};
