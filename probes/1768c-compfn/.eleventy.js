module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("n.x", "{{ b }}", { title: "D", templateEngineOverride: "njk", layout: "l.njk", eleventyComputed: { b: (d) => d.title + "!" }, permalink: "/c/{{ title }}.html" });
  c.addTemplate("r.x", "{{ b }}", { title: "D", layout: "l.njk", eleventyComputed: { b: (d) => d.title + "!", permalink: (d) => "/r/" + d.title + "/{{ title }}.html" } });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
