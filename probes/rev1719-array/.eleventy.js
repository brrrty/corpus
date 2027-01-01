module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => (d) => [tag, d.page.url, d.page.fileSlug, d.page.filePathStem, s].join("|") });
  c.addTemplateFormats("txt");
  c.addExtension(["txt", "TXT"], x("u"));
  return { templateFormats: ["md"], dir: { input: "src" } };
};
