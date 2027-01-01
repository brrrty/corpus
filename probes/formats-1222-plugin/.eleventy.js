module.exports = function (c) {
  c.addPlugin(function (p) { p.setTemplateFormats(["html"]); });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
