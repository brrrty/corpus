module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("s.x", "plain", { title: "D", templateEngineOverride: "11ty.js", layout: "l.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
