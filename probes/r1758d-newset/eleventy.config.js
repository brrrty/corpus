module.exports = function (c) {
  c.addFilter("len", function (v) { this.first = this.first || v; return this.first.length + "/" + v.length; });
  return { dir: { input: "src" } };
};
