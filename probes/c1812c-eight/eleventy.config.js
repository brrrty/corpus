module.exports = function (c) {
  c.addFilter("mix", function (item) { if (!item.data.soft) return item.templateContent; try { return item.templateContent; } catch (e) { return "none"; } });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
