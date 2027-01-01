module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(0);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
