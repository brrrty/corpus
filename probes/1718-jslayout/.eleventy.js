module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s, p) => (d) => "T[" + s + "]" + d.page.url });
  c.addTemplate("d.txt", "data", { layout: "j.11ty.js" });
  c.addTemplate("f.txt", "---\nlayout: j.11ty.js\n---\nfront", {});
  c.addTemplate("m.md", "md *x*", { layout: "j.11ty.js" });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
