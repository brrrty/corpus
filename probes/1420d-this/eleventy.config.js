module.exports = function (c) {
  c.addFilter("list", function () { return Object.keys(this).join(); });
  c.addFilter("copy", function () { return typeof { ...this }.context; });
};
