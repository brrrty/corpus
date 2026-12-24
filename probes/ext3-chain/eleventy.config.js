module.exports = function (c) {
  c.addTemplateFormats("txt2,scss");
  const compile = (s) => (data) => s.replace("CONTENT", data.content);
  c.addExtension("txt2", { outputFileExtension: "html", compile });
  c.addExtension("scss", { outputFileExtension: "css", useLayouts: false, compile });
  c.addCollection("inputs", (api) => api.getAll().map((p) => p.inputPath));
};
