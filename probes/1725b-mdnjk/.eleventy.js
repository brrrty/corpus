module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("op.x", "plain", { title: "D", templateEngineOverride: "md", permalink: "/op/{{ title | upper }}.html" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
