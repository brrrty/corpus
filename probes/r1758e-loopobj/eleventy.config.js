module.exports = function (c) {
  c.addFilter("k", function (v) { this.l = this.l || v; return this.l.index + "/" + this.l.last; });
  return { dir: { input: "src" } };
};
