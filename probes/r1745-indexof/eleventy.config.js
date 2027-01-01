module.exports = (c) => {
  const fn = function (items) { return String(items.map(x=>x.page).indexOf(this.page)); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
