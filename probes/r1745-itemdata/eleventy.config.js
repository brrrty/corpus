module.exports = (c) => {
  const fn = function (items) { return items.map(x=>[x.page===this.page,x.data.page===this.page,x.date===this.page.date].join()).join(';'); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
