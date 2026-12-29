module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
c.addLiquidTag("asg",()=>({render(ctx){Object.assign(ctx.getSync(["box"]),{seen:"S",list:["n"]});return "";}}));
c.addFilter("ents",(o)=>Object.entries({...o}).map(([k,v])=>k+"="+JSON.stringify(v)).join(";"));
c.addShortcode("sc",function(){return String(this.ctx?.environments?.box?.seen)+("seen" in this.ctx.environments.box);});
};
