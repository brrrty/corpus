module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addFilter("up", (s) => String(s).toUpperCase());
  c.addTemplate("n.x", "plain", { title: "d e", templateEngineOverride: "njk", permalink: "/n/{{ title | up | slugify }}{% if title %}-y{% endif %}/" });
  c.addTemplate("l.x", "plain", { title: "d e", templateEngineOverride: "liquid", permalink: "/l/{{ title | up | slugify }}/{{ page.fileSlug }}.html" });
  c.addTemplate("date.x", "plain", { title: "d", date: "2024-02-03", templateEngineOverride: "njk", permalink: "/dt/{{ page.date.getUTCFullYear() }}/{{ page.fileSlug }}/index.html" });
  c.addTemplate("nopl.x", "{{ page.url }}", { templateEngineOverride: "njk", permalink: false });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
