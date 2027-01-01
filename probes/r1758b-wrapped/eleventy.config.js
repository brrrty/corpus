module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("wr", function () { const o = { ...this }; o.n = 9; const q = Object.assign({}, this, { z: 1 }); return [this.n, "z" in this, q.n].join(); });
  return { dir: { input: "src" } };
};
