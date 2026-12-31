module.exports = function (c) {
  c.addPlugin((p) => { p.addPlugin((q) => q.setTemplateFormats(["html"])); }, { immediate: true });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
