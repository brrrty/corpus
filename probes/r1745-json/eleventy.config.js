module.exports = (c) => {
  const fn = function () { return Buffer.from(JSON.stringify(this.page)+JSON.stringify(Object.keys(this.page))).toString('hex'); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
