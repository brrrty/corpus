module.exports = function (c) {
  c.addPlugin((p) => { p.setTemplateFormats(["html"]); }); c.addFilter("sh", (s) => s + process.cwd());
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
