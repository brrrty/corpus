module.exports = (c) => {
  const fn = function (p) { return String(p===this.page); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
