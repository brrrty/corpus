module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
let api0; c.addCollection("x",(api)=>{api0=api.getAll();return [];}); c.on("eleventy.after",()=>{require("fs").writeFileSync("_site/after.txt",api0.map(p=>String(p.data.box.seen)).join());});
};
