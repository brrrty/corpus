module.exports = function (c) {
  c.addFilter("i", function () { const r = this.c === this.ctx; this.c = this.ctx; return String(r) + (this.ctx === this.getVariables()); });
  return { dir: { input: "src" } };
};
