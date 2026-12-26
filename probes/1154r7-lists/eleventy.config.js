module.exports = function (c) {
  c.addLiquidTag("keep", () => ({ render(ctx) { ctx.environments.posts = ctx.environments.collections.t; ctx.environments.one = [3,1,2]; return ""; } }));
  return { dir: { input: "src" } };
};
