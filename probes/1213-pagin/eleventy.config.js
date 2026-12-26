module.exports = function (c) {
  c.addShortcode("it", function () { return this.ctx.environments.pagination.pageNumber + this.ctx.environments.item + this.ctx.environments.page.url; });
  return { dir: { input: "src", output: "_site" } };
};
