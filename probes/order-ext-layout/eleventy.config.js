module.exports = function (c) {
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { outputFileExtension: "html", compile: (s) => (data) => s.replace("CONTENT", data.content) });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
