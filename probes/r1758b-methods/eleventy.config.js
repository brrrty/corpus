module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("me", function () { const had = Object.hasOwn(this, "init"); this.init = 3; return had + "" + this.init; });
  return { dir: { input: "src" } };
};
