module.exports = (c) => {
  const fn = function () { const p=Object.assign({},this.page); p.extra=2; return p.url+p.extra; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
