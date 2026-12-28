module.exports = function (c) {
  c.addPlugin(require("./css-plugin"), {});
  c.addFilter("sortByDate", (v) => v.sort((a, b) => new Date(b.date) - new Date(a.date)));
  return { templateFormats: ["md", "njk"], markdownTemplateEngine: "njk", dir: { input: "src" } };
};
