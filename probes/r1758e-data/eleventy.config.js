module.exports = function (c) {
  c.addFilter("k", function (v) { this.l = this.l || v; return this.l.map((p) => p.data.title).join(); });
  return { dir: { input: "src" } };
};
