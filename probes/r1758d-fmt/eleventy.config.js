module.exports = function (c) {
  c.addFilter("f", function (v) { if (!this.fmt) this.fmt = new Intl.NumberFormat("en-US"); return v.map((x) => this.fmt.format(x)).join(";"); });
  return { dir: { input: "src" } };
};
