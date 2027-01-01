module.exports = function (c) {
  c.addPlugin({ configFunction: (p) => p.addPlugin((q) => q.setTemplateFormats(["html"])) });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
