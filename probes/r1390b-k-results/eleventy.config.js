module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.on("eleventy.after",({results})=>require("fs").writeFileSync("_site/after.txt",results.map(r=>r.content).join()));
};
