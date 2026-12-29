module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
c.addLiquidTag("it",()=>({render(ctx){const b=ctx.getSync(["box"]);b.o=ctx.getSync(["collections"]).t[0];return "";}}));
};
