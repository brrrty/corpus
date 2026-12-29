module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let k;c.addFilter("keep",(o)=>{k??=o;return "";});const read=()=>{try{require("assert").deepStrictEqual(k,{a:1,in:{a:1},list:[{a:1}]});return "eq";}catch{return "ne";}};c.on("eleventy.after",()=>require("fs").writeFileSync("_site/after.txt",String(read())));
};
