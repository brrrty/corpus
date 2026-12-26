module.exports = function (c) {
  c.addLiquidTag("sub", (l) => ({ parse(t){ this.t = l.parse("{% increment n %}{{ title }}"); }, *render(ctx) { return yield l.renderer.renderTemplates(this.t, ctx); } }));
  return { dir: { input: "src" } };
};
