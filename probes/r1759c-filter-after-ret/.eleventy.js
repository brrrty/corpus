module.exports = function (c) {
  c.setTemplateFormats(["html"]); c.addFilter("sh", (s) => s + process.cwd());
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
