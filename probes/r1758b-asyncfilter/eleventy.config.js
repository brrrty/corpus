module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addAsyncFilter("ac", async function (v) { const b = this.n || 0; await new Promise((r) => setTimeout(r, 2)); this.n = b + 1; return v + ":" + this.n; });
  return { dir: { input: "src" } };
};
