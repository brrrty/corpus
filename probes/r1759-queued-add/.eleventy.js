module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["md"]); c.addPlugin((p) => p.addTemplateFormats("html"));
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
