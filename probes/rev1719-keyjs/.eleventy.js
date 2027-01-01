module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => (d) => [tag, d.page.url, d.page.fileSlug, d.page.filePathStem, s].join("|") });
  c.addTemplateFormats("foo");
  c.addExtension("FOO", { key: "11ty.js" });
  return { templateFormats: ["md"], dir: { input: "src" } };
};
