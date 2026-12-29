module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addFilter("extras", (l) => l.map((p) => p.extra || "").join());
  c.addFilter("setYear", (d) => { d.setUTCFullYear(1999); return ""; });
  c.addFilter("markAll", (l) => { l[0].data.mark = "new"; return "k"; });
  c.addFilter("year", (d) => d.getUTCFullYear());
  c.addShortcode("pageYear", function () { return this.page.date.getUTCFullYear(); });
  c.addPairedShortcode("pageYearP", function (x) { return x + this.page.date.getUTCFullYear(); });
  c.addAsyncShortcode("pageYearA", async function () { await null; return this.page.date.getUTCFullYear(); });
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const item = (s) => all.find((p) => p.fileSlug === s);
    const on = (s) => item(s).data;
    if (slug === 'b1') { on('a1').mark = 'new'; on('b3').mark = 'new'; on('a2').s = new Set(['x']); }
    return 1;
  });
  return { dir: { input: "src" } };
};
