module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;c.addFilter("keep",(o)=>{k??=o;return "";});const read=()=>{let s="";for(const x in k)s+=x;return s;};c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
