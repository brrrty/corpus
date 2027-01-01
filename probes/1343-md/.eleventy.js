module.exports = function (c) {
  c.addExtension("pre", { compile: (s, inputPath) => function (d) { return "*pre* " + s + " " + d.page.url + " " + inputPath; } });
  c.addTemplateFormats("pre");
  c.addTemplate("v.md", "---\ntitle: t\n---\nvirtual {{ title }}", {});
  c.addTemplate("h.html", "virtual {{ title }}", {});
  return { templateFormats: ["md", "html"], markdownTemplateEngine: "pre", htmlTemplateEngine: "pre", dir: { input: "src" } };
};
