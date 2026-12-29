const base = require("./base.js");
module.exports = function (c) {
  const r = base(c);
  let kept;
  c.addCollection("boxes", (api) => api.getFilteredByTag("t").map((p) => p.data.box));
  c.addCollection("k", (api) => { kept = api.getFilteredByTag("t")[0].data.box; return []; });
  c.addFilter("kept", () => String(kept.seen));
  c.addFilter("host", (o) => String(o.seen));
  c.addLiquidTag("push", () => ({ render(ctx) { ctx.getSync(["box", "list"]).push(9); return ""; } }));
  c.addLiquidTag("item", () => ({ render(ctx) { ctx.getSync(["objs"])[0].seen = "I"; return ""; } }));
  c.addLiquidTag("setobj", () => ({ render(ctx) { ctx.getSync(["box"]).o = ctx.getSync(["cfg"]); ctx.getSync(["cfg"]).z = "Z"; return ""; } }));
  return r;
};
