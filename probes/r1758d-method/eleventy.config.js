module.exports = function (c) {
  c.addFilter("k", function () { this.o = this.o || this.ctx.o; return this.o.a.length + this.o.b; });
  return { dir: { input: "src" } };
};
