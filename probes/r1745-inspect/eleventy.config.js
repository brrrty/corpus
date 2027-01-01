module.exports = (c) => {
  const fn = function () { return Buffer.from(require('util').inspect(this.page)).toString('hex'); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
