module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("o.x", "---\ntitle: t\n---\n**b** {{ title }}\n", { title: "D", templateEngineOverride: "11ty.js", layout: "l.njk" });
  c.addTemplate("op.x", "{{ title }}", { title: "D", templateEngineOverride: "11ty.js", permalink: "/op/{{ title }}.html" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
