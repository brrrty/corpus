module.exports = function (c) {
  c.addExtension("pre", { compile: (s) => (d) => "*pre* " + s });
  c.addTemplateFormats("pre");
  c.addTemplate("o.md", "---\na: 1\n---\nv {{ a }}", { templateEngineOverride: "njk,md" });
  c.addTemplate("n.md", "---\na: 1\nlayout: l.njk\n---\nv {{ a }}", { title: 2 });
  return { templateFormats: ["md", "njk"], markdownTemplateEngine: "pre", dir: { input: "src" } };
};
