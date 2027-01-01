module.exports = (c) => {
  const fn = function () { this.page.seen = true; return 'x'; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
