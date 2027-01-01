module.exports = (c) => {
  const fn = function () { Object.freeze(this.page); return this.page.url; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
