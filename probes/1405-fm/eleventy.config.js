module.exports = function (c) {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("setMonth", (d) => { d.setUTCMonth(8); return ""; });
  c.addFilter("inSetYear", (o) => { o.when.setUTCFullYear(1999); return ""; });
  c.addFilter("itemSetYear", (l) => { l[0].date.setUTCFullYear(1999); return ""; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addFilter("ym", (d) => d.toISOString());
  c.addFilter("years", (l) => l.map((p) => p.date.getUTCFullYear()).join());
  c.addFilter("pyears", (l) => l.map((p) => p.page.date.getUTCFullYear()).join());
  c.addFilter("dyears", (l) => l.map((p) => p.data.when.getUTCFullYear()).join());
  c.addShortcode("ctxYear", function () { return this.ctx.site.when.getUTCFullYear(); });
  c.addShortcode("ctxPage", function () { return this.ctx.page.date.getUTCFullYear(); });
  c.addShortcode("thisPage", function () { return this.page.date.getUTCFullYear(); });
  c.addAsyncFilter("aSetYear", async (d) => { await null; d.setUTCFullYear(1999); return ""; });
  c.addShortcode("scSet", (d) => { d.setUTCFullYear(1999); return ""; });
  return { dir: { input: "src" } };
};
