module.exports = function (c) {
  c.addTemplateFormats("txt2");
  c.addExtension(["txt2", "txt3"], { outputFileExtension: "txt", compile: (s) => () => s });
  c.addPreprocessor("p", "txt2", (data, content) => content + "!");
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
