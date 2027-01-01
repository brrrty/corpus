module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.setFrontMatterParsingOptions({ excerpt: true, excerpt_separator: "<!-- more -->" });
  c.addTemplate("o.x", "---\ntitle: F\n---\nA {{ title }}\n<!-- more -->\nB {{ page.excerpt }}", { title: "D", templateEngineOverride: "njk", layout: "l.njk" });
  c.addTemplate("m.x", "---\ntitle: F\n---\n# A {{ title }}\n<!-- more -->\nB", { title: "D", templateEngineOverride: "njk,md", layout: "l.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
