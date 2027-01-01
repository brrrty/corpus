module.exports = function (c) {
  c.addFilter("len", function (v) { this.first = this.first || v; return JSON.stringify(this.first); });
  return { dir: { input: "src" } };
};
