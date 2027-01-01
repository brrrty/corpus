module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("o.x", "{{ title }}", { title: "D", layout: "o.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
