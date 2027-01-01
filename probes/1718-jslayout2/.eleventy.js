module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s, p) => (d) => "T[" + s + "]" + d.page.url });
  c.addTemplate("f.txt", "---\nlayout: k.11ty.js\n---\nfront", { layout: "j.11ty.js" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
