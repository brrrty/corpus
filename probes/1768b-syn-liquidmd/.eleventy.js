module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("s.x", "plain", { title: "D", templateEngineOverride: "liquid,md", layout: "l.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
