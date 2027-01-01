module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  const K = Symbol("k"); c.addFilter("sy", function () { this[K] = (this[K] || 0) + 1; return this[K]; });
  return { dir: { input: "src" } };
};
