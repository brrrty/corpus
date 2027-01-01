module.exports = (c) => {
  const fn = function () { this.page.url = this.page.url; return this.page.url; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
