module.exports = function (c) {
  c.setTemplateFormats(["html"]); c.setTemplateFormats(null);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
