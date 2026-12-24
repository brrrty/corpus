module.exports = function (c) {
  c.addTemplateFormats("amp.html");
  c.addExtension("amp.html", { outputFileExtension: "html", compile: (s) => (data) => "CUSTOM " + (data.from ?? "none") });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
