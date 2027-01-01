module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.addTemplateFormats("txt");
  return { dir: { input: "src" } };
};
