module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;c.addShortcode("grab",function(){k??=this.ctx?.box??this.box;return "";});const read=()=>k&&k.seen;c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
