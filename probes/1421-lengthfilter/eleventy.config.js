module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("extras", (l) => l.map((p) => p.extra || "").join());
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("markAll", (l) => { l[0].data.mark = "new"; return "k"; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addShortcode("pageYear", function () { return this.page.date.getUTCFullYear(); });
  c.addPairedShortcode("pageYearP", function (x) { return x + this.page.date.getUTCFullYear(); });
  c.addAsyncShortcode("pageYearA", async function () { await null; return this.page.date.getUTCFullYear(); });
  c.addCollection("deep", (api) => ({ x: [{ y: { posts: api.getFilteredByTag("own") } }] }));
  c.addCollection("map", (api) => new Map([["k", api.getFilteredByTag("own")]]));
  return { dir: { input: "src" } };
};
