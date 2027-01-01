module.exports = function (c) {
  c.setTemplateFormats(null); c.setTemplateFormats(["html"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
