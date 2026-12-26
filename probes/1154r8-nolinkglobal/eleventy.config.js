module.exports = function (c) {
  c.addLiquidTag("setg", () => ({ render(ctx) { ctx.globals.v = "A"; return ""; } }));
  return { dir: { input: "src" } };
};
