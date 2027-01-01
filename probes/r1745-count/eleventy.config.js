module.exports = (c) => {
  const fn = function () { this.page.n = (this.page.n||0)+1; return String(this.page.n); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
