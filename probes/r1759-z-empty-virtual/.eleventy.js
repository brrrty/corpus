module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats([]); c.addTemplate && c.addTemplate("v.md", "v", {});
  return { dir: { input: "src" } };
};
