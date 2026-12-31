module.exports = function (c) {
  c.setTemplateFormats(["html"]); c.addPlugin((p) => p.setTemplateFormats(null));
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
