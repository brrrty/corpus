module.exports = (c) => {
  const fn = function () { this.page.date.setFullYear(1999); return String(this.page.date.getFullYear()); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
