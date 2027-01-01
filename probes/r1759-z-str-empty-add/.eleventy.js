module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(""); c.addTemplateFormats("njk");
  return { dir: { input: "src" } };
};
