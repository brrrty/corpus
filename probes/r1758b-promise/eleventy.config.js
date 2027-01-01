module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addAsyncFilter("pr", async function (v) { this.job = this.job || Promise.resolve(v); return await this.job; });
  return { dir: { input: "src" } };
};
