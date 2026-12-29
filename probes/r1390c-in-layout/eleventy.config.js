module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("idx",(l,o)=>l.indexOf(o)+"/"+l.includes(o)+"/"+l.findIndex(x=>x===o));c.addFilter("eq",(a,b)=>String(a===b));c.addFilter("get",(o,k)=>o[k]);c.addFilter("find",(l,n)=>l.find(x=>x.a==n));const seen=new Set();c.addFilter("first",(o)=>{const r=!seen.has(o);seen.add(o);return String(r);});
};
