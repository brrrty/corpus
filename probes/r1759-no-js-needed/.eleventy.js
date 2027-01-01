module.exports = function (c) {
  c.setTemplateFormats(["html"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
