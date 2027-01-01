module.exports = function (c) {
  c.addFilter("k", function (v, w) { this.w = this.w || w; return this.w.join("+"); });
  return { dir: { input: "src" } };
};
