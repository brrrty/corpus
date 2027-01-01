module.exports = (c) => {
  c.addFilter("n", function (s) { this.page._c ??= "c" + this.page.inputPath.length; return s + this.page._c; });
  return { dir: { input: "src" } };
};
