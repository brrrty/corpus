module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["html"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
