module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("as", function (v) { const b = [this.a, this.b].join("-"); Object.assign(this, { a: v, b: 2 }); return b; });
  return { dir: { input: "src" } };
};
