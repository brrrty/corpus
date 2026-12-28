const V = "{{ page.inputPath }}|{{ page.url }}|{{ page.fileSlug }}|{{ page.filePathStem }}|{{ page.outputFileExtension }}|{{ page.templateSyntax }}|{{ title }}";
module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s) => () => s });
  for (const p of ["UP.MD", "Mix.Md", "NJ.NJK", "LQ.Liquid", "HT.HTML", "sub/index.MD", "2024-01-02-D.MD", "C.TXT"]) {
    c.addTemplate(p, V, {});
  }
  return { templateFormats: ["md", "njk", "liquid", "html"], dir: { input: "src" } };
};
