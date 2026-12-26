module.exports = function (c) {
  c.addLiquidTag("k", () => ({ render(ctx) { const e = ctx.environments; e.d = new Date(Date.UTC(2020,0,2)); e.nul = null; e.nan = NaN; e.und = undefined; e.zero = -0; e.nest = {a:[1,{b:2}]}; e.f = "x"; return ""; } }));
  return { dir: { input: "src" } };
};
