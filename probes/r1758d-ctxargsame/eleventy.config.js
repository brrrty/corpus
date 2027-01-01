module.exports = function (c) {
  c.addFilter("k", function (v) { this.l = this.l || v; return String(this.ctx.a === v) + (this.l === this.ctx.a) + this.l.length; });
  return { dir: { input: "src" } };
};
