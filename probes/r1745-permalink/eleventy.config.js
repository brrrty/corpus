module.exports = (c) => {
  const fn = function () { return this.page.fileSlug+String(this.page.url); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
