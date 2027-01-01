module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => () => tag + " " + s });
  c.addExtension("txt", x("lower"));
  c.addExtension("TXT", x("upper"));
  return { markdownTemplateEngine: "TXT", templateFormats: ["md"], dir: { input: "src" } };
};
