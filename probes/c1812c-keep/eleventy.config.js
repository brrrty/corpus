module.exports = function (c) {
  c.addFilter("ex", function (item) { let t = ""; try { t = item.templateContent; } catch (e) {} if (!t) throw new Error("no content for " + item.url); return t; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
