module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addPreprocessor("p", "x", (data, content) => content.replace("plain", "changed") + "{{ title }}");
  c.addTemplate("fm.x", "---\ntitle: t\n---\nplain", { title: "D", layout: "l.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
