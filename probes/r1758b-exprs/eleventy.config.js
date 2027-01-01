module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("range", function (n) { this.r = (this.r || 0) + 1; return Array.from({ length: n }, (_, i) => i + this.r); });
  return { dir: { input: "src" } };
};
