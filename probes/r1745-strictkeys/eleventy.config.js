module.exports = (c) => {
  const fn = function () { return [Object.isFrozen(this.page),'url' in this.page,Object.isExtensible(this.page),typeof this.page].join(); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
