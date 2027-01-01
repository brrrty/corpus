module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => () => tag + " " + s });
  c.addExtension("TXT", x("upper"));
  return { markdownTemplateEngine: "txt", templateFormats: ["md"], dir: { input: "src" } };
};
