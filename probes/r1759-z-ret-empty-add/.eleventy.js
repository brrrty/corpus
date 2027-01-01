module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.addTemplateFormats("njk");
  return { templateFormats: [], dir: { input: "src" } };
};
