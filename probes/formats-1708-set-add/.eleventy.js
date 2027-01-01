module.exports = function (c) {
  c.setTemplateFormats(["html"]); c.addPlugin((p) => { p.setTemplateFormats(["njk"]); p.addTemplateFormats("md"); });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
