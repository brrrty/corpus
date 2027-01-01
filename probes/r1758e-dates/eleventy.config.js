module.exports = function (c) {
  c.addFilter("k", function (v) { this.l = this.l || v; return this.l.map((d) => d.getUTCFullYear()).join("+"); });
  return { dir: { input: "src" } };
};
