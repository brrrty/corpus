module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addGlobalData("layout", "l.njk");
  c.addGlobalData("title", "G");
  c.addGlobalData("eleventyComputed", { b: "{{ title }}!" });
  c.addTemplate("g.x", "---\nlayout: false\n---\n{# c #}", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
