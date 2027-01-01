module.exports = function (c) {
  c.setTemplateFormats(NaN);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
