module.exports = (c) => {
  const fn = function () { const {url,date,...rest}=this.page; return url+Object.keys(rest).sort().join(); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
