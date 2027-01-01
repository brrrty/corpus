module.exports = (c) => {
  const fn = function () { return new Intl.DateTimeFormat('en',{timeZone:'UTC'}).format(this.page.date)+(this.page.date instanceof Date)+Object.prototype.toString.call(this.page.date)+require('util').types.isDate(this.page.date); };
  c.addFilter('f', fn); c.addShortcode('s', fn);
  return { dir: { input: "src" } };
};
