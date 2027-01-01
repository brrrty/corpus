module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("fm.x", "---\ntitle: t\nlayout: l.njk\ntags: [fromfm]\npermalink: /no/\n---\nplain {{ title }} {% if %}", {});
  c.addTemplate("perm.x", "plain", { permalink: "/p/{{ title }}.html", title: "T" });
  c.addTemplate("comp.x", "{{ a }}", { a: "A", layout: "l.njk", eleventyComputed: { b: "{{ a }}", c: "lit" } });
  c.addTemplate("over.x", "---\ntitle: t\n---\n{{ a }}", { templateEngineOverride: "njk", a: "over" });
  c.addTemplate("overmd.x", "---\ntitle: t\n---\n**b**", { templateEngineOverride: "md" });
  c.addTemplate("empty.x", "", {});
  c.addTemplate("tagged.x", "---\ntags: [nope]\n---\n", { tags: ["yes"] });
  c.addTemplate("syn.x", "s", { layout: "s.njk" });
  c.addTemplate("synover.x", "s", { layout: "s.njk", templateEngineOverride: "njk" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
