module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
const all = [], by = new Map();
c.addFilter("keep", (o) => { all.push(o); return ""; });
c.addFilter("memo", (o) => { if (!by.has(o)) by.set(o, o.a); return by.get(o); });
c.addFilter("same", (o) => String(all.includes(o)));
};
