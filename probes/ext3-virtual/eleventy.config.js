module.exports = function (c) {
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { outputFileExtension: "txt", compile: (s) => () => s });
  c.addTemplate("v.txt2", "V", { date: "2020-01-01" });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
