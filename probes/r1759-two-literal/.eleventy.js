module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["html"]); c.setTemplateFormats(["md"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
