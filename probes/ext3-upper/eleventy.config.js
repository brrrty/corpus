module.exports = function (c) {
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { outputFileExtension: "txt", getData: false, read: true, compile: (s) => () => s });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
