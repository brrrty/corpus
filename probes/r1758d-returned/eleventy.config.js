module.exports = function (c) {
  c.addFilter("mk", function () { this.l = this.l || [1]; return this.l; });
  return { dir: { input: "src" } };
};
