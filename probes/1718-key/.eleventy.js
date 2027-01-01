module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { key: "njk" });
  c.addTemplate("k.foo", "{{ page.url }} {{ [1,2] | length }}", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
