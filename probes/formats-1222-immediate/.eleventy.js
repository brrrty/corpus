module.exports = function (c) {
  c.addPlugin(function (p) { p.setTemplateFormats(["html"]); }, { immediate: true });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
