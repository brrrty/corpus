module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("byT", function (v) { this.g = this.g || v.map((i) => i.data.title).sort(); return this.g; });
  return { dir: { input: "src" } };
};
