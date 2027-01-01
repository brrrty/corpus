module.exports = function (c) {
  const x = (tag) => ({ compile: (s) => () => tag + " " + s });
  c.addExtension("txt", x("lower"));
  return { markdownTemplateEngine: "TXT", templateFormats: ["md"], dir: { input: "src" } };
};
