module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
const m=new WeakMap();c.addFilter("cnt",(o)=>{m.set(o,(m.get(o)||0)+1);return m.get(o);});class Q{constructor(){this.a={b:1}}};c.addGlobalData("q",()=>new Q());const gg={z:{y:1}};c.addGlobalData("gg",gg);c.addFilter("isgg",(o)=>String(o===gg||o===gg.z));
};
