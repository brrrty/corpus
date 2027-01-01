module.exports = (c) => {
  const fn = function (items) { return [this.page.url, items.findIndex(x=>x.page===this.page)].join(); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
