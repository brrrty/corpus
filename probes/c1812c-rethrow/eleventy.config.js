module.exports = function (c) {
  c.addFilter("ex", function (item) { try { return item.templateContent; } catch (e) { throw e; } });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
