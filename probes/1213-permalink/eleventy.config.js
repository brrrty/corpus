module.exports = function (c) {
  c.addShortcode("p", function () { return this.ctx.environments.title + (this.page ? this.page.fileSlug : "none"); });
  return { dir: { input: "src", output: "_site" } };
};
