module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
const bag={};c.addFilter("keep",(o)=>{bag[Object.keys(bag).length]={o,l:[o.in]};return "";});const read=()=>JSON.stringify(bag);c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
