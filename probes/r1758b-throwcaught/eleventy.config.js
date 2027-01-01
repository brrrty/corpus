module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("tc", function () { try { this.t = 1; null.x; } catch { this.t++; } return this.t; });
  return { dir: { input: "src" } };
};
