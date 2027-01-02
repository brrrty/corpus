module.exports = function (c) {
  c.addFilter("excerpt", function (item) { try { return item.templateContent.replace(/<[^>]+>/g, "").trim().slice(0, 5); } catch (e) { return ""; } });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
