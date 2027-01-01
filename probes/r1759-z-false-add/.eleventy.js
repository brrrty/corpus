module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(false); c.addTemplateFormats("njk");
  return { dir: { input: "src" } };
};
