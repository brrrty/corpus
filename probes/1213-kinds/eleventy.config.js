module.exports = function (c) {
  c.addLiquidShortcode("a", function (x) { return "a" + x + this.ctx.environments.title; });
  c.addAsyncShortcode("b", async function (x) { return "b" + x + this.ctx.environments.title; });
  c.addPairedLiquidShortcode("d", function (body, x) { return "d" + body + x + this.ctx.environments.title; });
  c.addPairedAsyncShortcode("e", async function (body, x) { const { ctx } = this; return "e" + body + x + ctx.environments.title; });
  return { dir: { input: "src", output: "_site" } };
};
