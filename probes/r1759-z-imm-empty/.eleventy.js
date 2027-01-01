module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["md"]); c.addPlugin((p) => p.setTemplateFormats([]), { immediate: true });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
