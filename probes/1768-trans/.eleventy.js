module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTransform("t", function (content) { return content + "|" + this.page.inputPath + "|" + this.page.outputPath; });
  c.addFilter("up", (s) => s.toUpperCase());
  c.addTemplate("nested/dir/index.x", "---\nk: 1\n---\nz", { title: "T" });
  c.addTemplate("2020-01-02-dated.x", "---\nk: 1\n---\nz", { layout: "l.njk" });
  c.addGlobalData("permalink", () => undefined);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
