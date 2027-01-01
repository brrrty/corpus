module.exports = function (c) {
  const x = (tag, more) => ({ compile: (s) => (d) => tag + " " + s, ...more });
  c.addExtension("TXT", x("upper"));
  return { htmlTemplateEngine: "TXT", templateFormats: ["md", "html"], dir: { input: "src" } };
};
