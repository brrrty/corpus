module.exports = (c) => {
  c.addFilter('g', function(){ return this.page.url; }); const fn = function () { return c.getFilter('g').call(this,1); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
