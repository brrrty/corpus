module.exports = function (c) {
  c.addFilter("k", function (v) { this.it = this.it || { list: v }; return this.it.list.map((x) => x * 2).join("+"); });
  return { dir: { input: "src" } };
};
