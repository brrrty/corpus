module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["md"]); c.setTemplateFormats(null);
  return { templateFormats: [], dir: { input: "src" } };
};
