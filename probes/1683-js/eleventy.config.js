module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", { outputFileExtension: "js", compile: () => () => "JS" });
  return { dir: { input: "src" } };
};
