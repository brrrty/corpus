module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("d/op.x", "plain", { title: "D" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
