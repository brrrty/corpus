module.exports = function (c) {
  class H { constructor(t) { this.t = t; } who() { return this.t.ctx.who + this.t.getVariables().who; } } c.addFilter("init", function () { this.h = new H(this); return ""; }); c.addFilter("sc", function () { return this.h.who(); });
  return { dir: { input: "src" } };
};
