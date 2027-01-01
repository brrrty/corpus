module.exports = function (c) {
  c.setTemplateFormats("*");
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
