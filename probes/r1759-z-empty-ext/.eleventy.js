module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats([]); c.addTemplateFormats("foo"); c.addExtension("foo", { compile: (s) => () => s });
  return { dir: { input: "src" } };
};
