module.exports = function (c) {
  class P { constructor() { this.n = 1; } toString() { return "P" + this.n; } } const p = new P(); c.addGlobalData("p", () => p);
  c.on("eleventy.contentMap", () => { p.n = 2; });
  return { dir: { input: "src" } };
};
