module.exports = (c) => {
  c.addFilter("n", function (s) { this.page._c ??= { v: [this.page.inputPath.length] }; return s + this.page._c.v.join(); });
  return { dir: { input: "src" } };
};
