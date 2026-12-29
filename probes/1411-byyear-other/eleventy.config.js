module.exports = function (c) {
  c.addFilter("up", (l) => l.sort().join());
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addFilter("years", (l) => l.map((p) => p.date.getUTCFullYear()).join());
  c.addShortcode("ctxPage", function () { return this.ctx.page.date.getUTCFullYear(); });
  c.addShortcode("thisPage", function () { return this.page.date.getUTCFullYear(); });
  c.addShortcode("ctxSet", function () { this.ctx.collections.own[0].date.setUTCFullYear(1999); return ""; });
  c.addCollection("groups", (api) => [{ year: 2020, posts: api.getFilteredByTag("own") }]);
  c.addCollection("byYear", (api) => ({ y2020: api.getFilteredByTag("own") }));
  return { dir: { input: "src" } };
};
