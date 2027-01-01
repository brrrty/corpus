module.exports = function (c) {
  c.addFilter("len", function (v) { return v.length; }); c.addFilter("k", function (v) { this.l = this.l || v; return this.l.length; }); c.addFilter("r", function () { return this.l.length; });
  return { dir: { input: "src" } };
};
