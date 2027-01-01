module.exports = function (c) {
  c.addFilter("k", function (v) { this.l = this.l || v; return { list: this.l, n: this.l.length }; });
  return { dir: { input: "src" } };
};
