module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;c.addFilter("keep",(o)=>{k??=o;return "";});const read=()=>Object.hasOwn(k,"seen")+","+Object.getOwnPropertyNames(k).length;c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
