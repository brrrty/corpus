module.exports = function (c) {
  const m = new Map();
  c.addFilter("memo", function (item) { if (!m.has(item.url)) { try { m.set(item.url, item.templateContent); } catch (e) { return "none"; } } return m.get(item.url); });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
