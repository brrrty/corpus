module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("keep", function (v) { this.items = v; return v.length; }); c.addFilter("use", function () { return this.items.map((i) => i.url + i.data.title).join(); });
  return { dir: { input: "src" } };
};
