module.exports = (c) => {
  const fn = function () { this.page._c ??= this.page.url+'!'; return this.page._c; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
