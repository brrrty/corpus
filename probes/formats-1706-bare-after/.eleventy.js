module.exports = function (c) {
  c.setTemplateFormats(["html"]); c.setTemplateFormats();
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
