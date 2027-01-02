module.exports = function (c) {
  c.addFilter("safeContent", function (item) {
    try { return item.templateContent || null; } catch (e) { return null; }
  });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
