module.exports = function (c) {
  c.setTemplateFormats(0n);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
