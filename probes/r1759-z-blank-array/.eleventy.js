module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats([""]);
  return { dir: { input: "src" } };
};
