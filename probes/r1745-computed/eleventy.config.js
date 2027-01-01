module.exports = (c) => {
  const fn = function () { return this.page.url+this.page.fileSlug; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
