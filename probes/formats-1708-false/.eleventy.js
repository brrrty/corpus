module.exports = function (c) {
  c.setTemplateFormats(false);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
