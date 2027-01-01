module.exports = function (c) {
  c.addFilter("k", function (v) { this.l = this.l || v; this.c = this.c || this.ctx; return this.l.length + String(this.c.t); }); c.addFilter("r", function () { return this.l.length + String(this.c.t); });  c.addFilter("cs", function (v) { return v.map((i) => i.content.trim()).join(); });
  return { dir: { input: "src" } };
};
