module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
const m=new WeakMap(); c.addFilter("cnt",(o)=>{m.set(o,(m.get(o)||0)+1);return m.get(o);});
};
