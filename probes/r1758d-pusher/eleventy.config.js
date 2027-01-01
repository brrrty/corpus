module.exports = function (c) {
  c.addFilter("p", function (v) { this.l = this.l || v; this.l.push(5); return this.l.length; });
  return { dir: { input: "src" } };
};
