module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
const seen=new Set();c.addFilter("first",(o)=>{const r=!seen.has(o);seen.add(o);return String(r);});
};
