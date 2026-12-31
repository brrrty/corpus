module.exports = function (c) {
  c.addTemplateFormats("amp.html,js");
  c.addExtension("amp.html", { outputFileExtension: "xml", compile: () => () => "AMP" });
  c.addExtension("js", { outputFileExtension: "js", compile: () => () => "JS" });
  return { dir: { input: "src" } };
};
