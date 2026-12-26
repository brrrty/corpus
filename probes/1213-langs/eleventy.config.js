module.exports = function (c) {
  c.addShortcode("t", function () { return typeof this.ctx; });
  c.addShortcode("pg", function () { return this.ctx ? "ctx " + (this.ctx.page ? this.ctx.page.url : "nopage") : "noctx " + this.page.url; });
  return { dir: { input: "src", output: "_site" } };
};
