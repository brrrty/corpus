module.exports = function (c) {
  c.addFilter("k", function () { this.o = this.o || this.ctx.o; return this.o.a + (this.o === this.ctx.o); });
  return { dir: { input: "src" } };
};
