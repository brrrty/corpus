module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addNunjucksAsyncFilter("ac", function (v, cb) { setTimeout(() => { this.n = (this.n || 0) + 1; cb(null, v + ":" + this.n); }, 2); });
  return { dir: { input: "src" } };
};
