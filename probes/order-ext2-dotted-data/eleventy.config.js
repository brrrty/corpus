module.exports = function (c) {
  c.addTemplateFormats("mod.css");
  c.addExtension("mod.css", { outputFileExtension: "css", compile: (s) => () => s });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
