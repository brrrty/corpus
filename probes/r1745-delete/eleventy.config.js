module.exports = (c) => {
  const fn = function () { delete this.page.nope; return this.page.url; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
