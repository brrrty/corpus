module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("op.x", "plain", { title: "D", templateEngineOverride: "11ty.js", permalink: "" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
