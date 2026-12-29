module.exports = (c) => {
c.addLiquidTag("set", () => ({
  parse(t) { [this.p, this.k, this.v] = t.args.split(" "); },
  render(ctx) { ctx.getSync(this.p.split("."))[this.k] = this.v; return ""; },
}));
c.addFilter("js", (o) => JSON.stringify(o));
c.addLiquidTag("late",()=>({render(ctx){const b=ctx.getSync(["box"]);setTimeout(()=>{b.seen="L";},0);return "";}}));c.addLiquidTag("wait",()=>({async render(){await new Promise(r=>setTimeout(r,40));return "";}}));
};
