module.exports = (c) => {
  let n = 0, parsed = 0, made = 0;
  c.addLiquidTag("count", () => { made++; return { parse() { parsed++; this.p = parsed; }, render() { return `n${++n}`; } }; });
  c.addLiquidTag("made", () => ({ render: () => `made${made}` }));
  c.addLiquidTag("once", () => ({ render(ctx) { const u = ctx.getSync(["page", "url"]); seen.push(u); return seen.join(";"); } }));
  const seen = [];
};
