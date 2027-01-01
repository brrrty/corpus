module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("cfg", function () { this.o = this.o || { a: [1, 2], b: { c: 3 } }; return this.o; });
  return { dir: { input: "src" } };
};
