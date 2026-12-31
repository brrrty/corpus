module.exports = function (c) {
  c.addTemplateFormats("amp.html");
  c.addExtension("amp.html", { outputFileExtension: "xml", compile: () => () => "AMP" });
  c.addExtension("html", { outputFileExtension: "txt", compile: () => () => "OVERRIDE" });
  return { dir: { input: "src" } };
};
