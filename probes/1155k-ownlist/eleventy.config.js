module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;
c.addFilter("keep", (o) => { k ??= o; return ""; });
c.addFilter("kget", () => String(k && k[0].seen));
c.addFilter("is", (o) => String(k === o));
};
