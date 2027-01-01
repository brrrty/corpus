module.exports = function (c) {
  c.addFilter("count", function () { this.n = (this.n || 0) + 1; return this.n; });
  c.addFilter("sets", function () { const had = "mine" in this; this.mine = 1; return String(had); });
  c.addFilter("reads", function () { return String(this.mine); });
  c.addFilter("date1", function () { this.d = this.d || new Date(0); return this.d.toISOString().slice(0, 10); }); class R { constructor() { this.c = 0; } go() { return ++this.c; } } c.addFilter("cls", function () { this.r ??= new R(); return this.r.go(); });
  return { dir: { input: "src" } };
};
