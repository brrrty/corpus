module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
let l;c.addFilter("reg",(x)=>{l??=x;return "";});c.addFilter("pos",(o)=>l?String(l.indexOf(o)):"");
};
