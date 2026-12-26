module.exports = function (c) {
  c.addShortcode("list", function () { return this.ctx.environments.collections.post.map((p) => p.data.title + p.url).join(); });
  c.addShortcode("cont", function () { return this.ctx.environments.collections.post.map((p) => p.templateContent.trim()).join("|"); });
  return { dir: { input: "src", output: "_site" } };
};
