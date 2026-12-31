module.exports = function (c) {
  c.addTemplateFormats("amp.html,mod.css");
  c.addExtension("amp.html", { outputFileExtension: "html", useLayouts: false, compile: () => () => "AMP" });
  c.addExtension("css", { outputFileExtension: "css", useLayouts: false, compile: (s) => () => "CSS " + s });
  c.addExtension("mod.css", { outputFileExtension: "txt", compile: (s) => () => "MOD " + s });
  return { dir: { input: "src" } };
};
