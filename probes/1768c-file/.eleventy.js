module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("v.x", "v {{ title }}", { title: "V" });
  return { templateFormats: ["md", "njk", "11ty.js"], dir: { input: "src" } };
};
