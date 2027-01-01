module.exports = function (c) {
  c.setTemplateFormats(true);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
