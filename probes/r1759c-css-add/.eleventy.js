module.exports = function (c) {
  c.setTemplateFormats(["md"]); c.addTemplateFormats("css"); c.addFilter("sh", (s) => s + process.cwd());
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
