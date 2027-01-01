module.exports = function (c) {
  c.addFilter("s", function (v) { const r = this.v === v; this.v = v; return String(r); });
  return { dir: { input: "src" } };
};
