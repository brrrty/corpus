module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => (d) => [tag, d.page.url, d.page.fileSlug, d.page.filePathStem, s].join("|") });
  c.addExtension("FOO", { key: "md", ...x("k") });
  return { templateFormats: ["md"], dir: { input: "src" } };
};
