module.exports = function (c) {
  c.setTemplateFormats("amp.html,liquid");
  c.addExtension("amp.html", { outputFileExtension: "xml", compile: () => () => "AMP" });
  return { dir: { input: "src" } };
};
