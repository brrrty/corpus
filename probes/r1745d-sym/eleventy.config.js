module.exports = (c) => {
  const k = Symbol("k");
  c.addFilter("s", function (x) { this.page[k] = (this.page[k] || 0) + 1; return x + this.page[k]; });
  return { dir: { input: "src" } };
};
