module.exports = function (c) {
  c.setTemplateFormats(["html"]);
  return { templateFormats: ["md", "njk", "liquid"], dir: { input: "src" } };
};
