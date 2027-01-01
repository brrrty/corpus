module.exports = (c) => {
  const fn = function (items) { const i=items.find(x=>x.page===this.page); return i? i.url+i.data.title : 'none'; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
