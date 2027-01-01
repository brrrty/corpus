module.exports = (c) => {
  const fn = function () { const p={...this.page,x:1}; p.url='/z/'; return p.url+this.page.url+p.x; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
