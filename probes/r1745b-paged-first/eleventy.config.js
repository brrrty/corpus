module.exports = (c) => {
  const at = function (items) { return items.findIndex((i) => i.page === this.page); };
  const arg = function (items, p) { return items.findIndex((i) => i.page === p); };
  const same = function (p) { return String(p === this.page); };
  c.addFilter('at', at); c.addFilter('arg', arg); c.addFilter('same', same); c.addShortcode('sat', at);
  return { dir: { input: 'src' } };
};
