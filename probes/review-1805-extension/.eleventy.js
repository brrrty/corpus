module.exports = function (c) {
  c.addExtension("css", { outputFileExtension: "css", compile: (s) => () => s });
  c.addTemplate("x.css", "virtual{}", {});
  return { templateFormats: ["md", "css"], dir: { input: "src" } };
};
