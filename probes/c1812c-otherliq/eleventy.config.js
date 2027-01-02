module.exports = function (c) {
  c.addFilter("safe1", function (item) { try { return item.templateContent; } catch (e) { return "none"; } });
  c.addFilter("plain", function (item) { return item.templateContent; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
