module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let f;c.addFilter("keep",(o)=>{f??=o.list;return "";});const read=()=>f[0].seen;c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
