module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.addTemplateFormats("njk"); c.setTemplateFormats(["html"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
