module.exports = function (c) {
  c.addFilter("k", function (v, o) { this.o = this.o || o; return this.o.x.join("+") + Object.keys(this.o).join(); });
  return { dir: { input: "src" } };
};
