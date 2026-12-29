module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
c.addGlobalData("gd",{v:1}); c.addGlobalData("gf",()=>({v:2}));
};
