module.exports = (c) => {
  c.addFilter("f", function (page) { return [page === this.page, page.url === this.page.url].join(); });
  c.addFilter("at", function (items) { return items.findIndex((i) => i.page === this.page); });
  c.addShortcode("s", function (page) { return [page === this.page, page.url === this.page.url].join(); });
  return { dir: { input: "src" } };
};
