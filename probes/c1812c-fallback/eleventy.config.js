module.exports = function (c) {
  c.addFilter("ex", function (item) { return item.data.excerpt || item.templateContent; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
