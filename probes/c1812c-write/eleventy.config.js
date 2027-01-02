module.exports = function (c) {
  c.addFilter("sum", function (item) { item.data.sum = (item.data.sum || "") + "x" + item.templateContent.length; return item.data.sum; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
