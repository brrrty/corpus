module.exports = (c) => {
  const m=new WeakMap();
  const fn = function () { const n=(m.get(this.page)||0)+1; m.set(this.page,n); return String(n); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
