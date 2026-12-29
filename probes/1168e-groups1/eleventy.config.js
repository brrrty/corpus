module.exports = (c) => {
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addFilter("years", (l) => l.map((p) => p.date.getUTCFullYear()).join());
  c.addCollection("groups", (api) => [{ year: 2020, posts: api.getFilteredByTag("own") }]);
  c.addCollection("byYear", (api) => ({ y2020: api.getFilteredByTag("own") }));
  c.addShortcode("thisPage", function () { return this.page.date.getUTCFullYear(); });
  c.addShortcode("inThisPage", function () { const { page: { date } } = this; return date.getUTCFullYear(); });
  c.addShortcode("spread", function () { return { ...{ ...this }.page }.date.getUTCFullYear(); });
  c.addFilter("ofThisPage", function () { return this.page.date.getUTCFullYear(); });
  c.addShortcode("thisUrl", function () { return this.page.url; });
  return { dir: { input: "src" } };
};
