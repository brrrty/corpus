module.exports = function (c) {
  const x = { compile: (s) => function (d) { return [d.page.inputPath, d.page.url, d.page.fileSlug, d.page.filePathStem, s].join("|"); } };
  c.addTemplateFormats("TXT");
  c.addExtension("TXT", x);
  c.addTemplateFormats("Foo");
  c.addExtension("Foo", x);
  return { templateFormats: ["md"], dir: { input: "src" } };
};
