module.exports = function (c) {
  c.setTemplateFormats(["css"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
