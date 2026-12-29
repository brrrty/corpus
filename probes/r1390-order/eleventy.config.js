module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
c.addLiquidTag("re",()=>({render(ctx){const b=ctx.getSync(["box"]);delete b.a;b["10"]="t";b["2"]="u";b.a="v";return "";}}));
};
