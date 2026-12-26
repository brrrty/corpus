module.exports = (c) => {
  c.addLiquidTag("list", (l) => ({ render(ctx) { return ctx.getSync(["collections", "post"]).map((p) => p.url + p.templateContent.trim() + p.data.title).join(); } }));
  c.addLiquidTag("names", () => ({ render: (ctx) => Object.keys(ctx.getSync(["collections"])).sort().join() }));
  c.addLiquidTag("wr", () => ({ render(ctx) { ctx.environments.zed = "Z"; ctx.bottom().low = "L"; return ""; } }));
  c.addCollection("rev", (a) => a.getFilteredByTag("post").reverse());
};
