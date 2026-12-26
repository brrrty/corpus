module.exports = (c) => {
  c.addLiquidTag("putenv", () => ({ parse(t) { this.k = t.args; }, render(ctx) { ctx.environments[this.k] = "W"; return ""; } }));
  c.addLiquidTag("hi", () => ({ render: () => "HI" }));
};
