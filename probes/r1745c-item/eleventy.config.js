module.exports = (c) => {
  c.addFilter("w", function (l) { const i = l.find((x) => x.page.url === this.page.url); i.page.k = (i.page.k || 0) + 1; return this.page.k + "," + i.page.k; });
  return { dir: { input: "src" } };
};
