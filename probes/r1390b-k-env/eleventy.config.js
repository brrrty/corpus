module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;c.addLiquidTag("hold",()=>({render(ctx){k??=ctx.environments;return "";}}));const read=()=>k.box.seen;c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
