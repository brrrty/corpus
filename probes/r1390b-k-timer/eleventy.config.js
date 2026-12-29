module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
const ps=[];c.addFilter("keep",(o)=>{ps.push(new Promise(r=>setTimeout(()=>r(o.seen),300)));return "";});c.on("eleventy.after",async()=>{require("fs").writeFileSync("_site/after.txt",String(await Promise.all(ps)));});
};
