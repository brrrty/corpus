module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => (d) => [tag, d.page.url, d.page.fileSlug, d.page.filePathStem, s].join("|") });
  c.addExtension("MD", x("u"));
  c.addExtension("NJK", x("u"));
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
