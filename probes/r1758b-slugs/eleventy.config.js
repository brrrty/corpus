module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("uid", function (s) { this.ids = this.ids || {}; const n = this.ids[s] = (this.ids[s] || 0) + 1; return n > 1 ? s + "-" + n : s; }); c.addFilter("used", function () { return Object.keys(this.ids || {}).join(); });
  return { dir: { input: "src" } };
};
