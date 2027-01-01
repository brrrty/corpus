module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  class H { constructor(t) { this.t = t; } who() { return this.t.ctx.who; } } c.addFilter("sc", function () { this.h = this.h || new H(this); return this.h.who(); });
  return { dir: { input: "src" } };
};
