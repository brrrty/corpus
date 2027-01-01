module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("o.x", "*plain* {# c #}", { templateEngineOverride: "njk" });
  c.addTemplate("m.x", "*plain*", { templateEngineOverride: "md" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
