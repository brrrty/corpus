module.exports = function (c) {
  c.addTemplateFormats("mod.css");
  c.addExtension("css", { outputFileExtension: "css", compile: (s) => () => "CSS" });
  c.addExtension("mod.css", { outputFileExtension: "css", compile: (s) => (data) => "MOD " + (data.from ?? "none") });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
