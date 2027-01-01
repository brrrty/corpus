module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addFilter("up", (s) => String(s).toUpperCase());
  c.addTemplate("p1.md", "one", { tags: "post", title: "P1" });
  c.addTemplate("p2.x", "two {{ title }}", { tags: "post", title: "P2" });
  c.addTemplate("list.x", "{% for p in collections.post %}[{{ p.data.title | up }} {{ p.url }}]{% endfor %}", { templateEngineOverride: "njk", layout: "l.njk" });
  c.addTemplate("plain.x", "{% for p in collections.post %}{{ p.url }}{% endfor %}", { layout: "l.njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
