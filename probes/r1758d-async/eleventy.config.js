module.exports = function (c) {
  c.addNunjucksAsyncFilter("k", function (v, cb) { this.l = this.l || v; this.c = this.c || this.ctx; setTimeout(() => cb(null, this.l.length + this.c.who), 2); });
  return { dir: { input: "src" } };
};
