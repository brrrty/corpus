module.exports = function (c) {
  c.addFilter("ex", function (item) { return item.templateContent; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
