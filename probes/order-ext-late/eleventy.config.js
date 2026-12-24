module.exports = function (c) {
  c.addTemplateFormats("txt2,css");
  c.addExtension("txt2", { outputFileExtension: "txt", compile: (s) => () => s });
  c.addExtension("css", { outputFileExtension: "css", compile: (s) => (data) => s.replace("CONTENT", data.content) });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
