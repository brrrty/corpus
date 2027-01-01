module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("sc", function () { if (!this.title2) this.title2 = this.ctx.title + "!"; return this.title2; });
  return { dir: { input: "src" } };
};
