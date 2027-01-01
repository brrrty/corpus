module.exports = (c) => {
  const fn = function () { return structuredClone(this.page).url; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
