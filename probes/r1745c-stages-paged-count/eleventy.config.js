module.exports = (c) => {
  c.addFilter("n", function (s) { this.page.n = (this.page.n || 0) + 1; return s + this.page.n; });
  return { dir: { input: "src" } };
};
