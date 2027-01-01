module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s) => () => s });
  return { templateFormats: ["md", "njk", "liquid", "html"], dir: { input: "src" } };
};
