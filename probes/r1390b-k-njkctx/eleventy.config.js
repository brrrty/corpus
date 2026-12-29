module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;c.addNunjucksGlobal("gr",function(){k??=this.ctx;return "";});const read=()=>k&&k.box.seen;c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
