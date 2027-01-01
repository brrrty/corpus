module.exports = function (c) {
  c.addNunjucksShortcode("s", function (v) { const r = this.l ? 1 : 0; this.l = v; return r + this.l.join("+") + this.ctx.who; });
  return { dir: { input: "src" } };
};
