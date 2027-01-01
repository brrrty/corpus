module.exports = function (c) {
  c.addFilter("k", function () { this.l = this.l || this.ctx.a; return this.l.join("+"); });  c.addFilter("plain", function () { return this.l.length; });
  return { dir: { input: "src" } };
};
