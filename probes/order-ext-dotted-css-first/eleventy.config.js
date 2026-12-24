module.exports = function (c) {
  c.addTemplateFormats("mod.css,css");
  c.addExtension("css", { outputFileExtension: "css", compile: (s) => () => s });
  c.addExtension("mod.css", { outputFileExtension: "css", compile: (s) => () => s });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
