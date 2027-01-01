module.exports = (c) => {
  const fn = function () { this.page = {url:'/q/'}; return this.page.url; };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
