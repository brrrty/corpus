module.exports = (c) => {
  const fn = function () { this.extra = 1; return this.page.url+this.extra; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
