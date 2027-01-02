module.exports = function (c) {
  c.addFilter("full", (p) => p.templateContent);
  c.addFilter("excerpt", function (item) { try { return item.templateContent.replace(/<[^>]+>/g, "").trim().slice(0, 7); } catch (e) { return ""; } });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
