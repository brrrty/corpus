module.exports = function (c) {
  const m = new Map();
  c.addFilter("memo", function (item) { if (!m.has(item.url)) m.set(item.url, item.templateContent); return m.get(item.url); });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
