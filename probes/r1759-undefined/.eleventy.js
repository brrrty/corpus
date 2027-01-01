module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["html"]); c.setTemplateFormats();
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
