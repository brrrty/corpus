module.exports = function (c) {
  c.addFilter("n", function (v) { this.n = (this.n || 0) + 1; return this.n + ":" + v.length; });
  return { dir: { input: "src" } };
};
