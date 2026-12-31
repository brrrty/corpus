module.exports = function (c) {
  c.setTemplateFormats("js,page.md");
  c.addExtension("js", { outputFileExtension: "js", compile: () => () => "JS" });
  c.addExtension("page.md", { outputFileExtension: "txt", compile: () => () => "PAGE" });
  return { dir: { input: "src" } };
};
