module.exports = function (c) {
  c.addTemplateFormats("page.md");
  c.addExtension("page.md", { compile: (s) => () => "PAGE " + s });
  return { templateFormats: ["md"], dir: { input: "src" } };
};
