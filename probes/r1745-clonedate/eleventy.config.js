module.exports = (c) => {
  const fn = function () { return String(structuredClone(this.page.date).getTime()); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
