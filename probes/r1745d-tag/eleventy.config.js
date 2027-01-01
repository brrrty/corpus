module.exports = (c) => {
  c.addFilter("n", function (s) { (this.page.notes ||= []).push(s); return "[" + this.page.notes.length + "]"; });
  c.addFilter("list", function () { return (this.page.notes || []).join(); });
  c.addLiquidTag("put", () => ({ parse(t) { this.k = t.args.trim(); }, render(ctx) { ctx.environments.o[this.k] = 1; return ""; } }));
  return { dir: { input: "src" } };
};
