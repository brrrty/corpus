module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { useLayouts: false, compileOptions: { permalink: (s, p) => (d) => "/perm/" + d.title + d.page.fileSlug + ".txt" }, compile: (s, p) => { if (s.startsWith("skip")) return; return (d) => "T[" + s + "]" + d.title; } });
  c.addTemplate("sub/a.txt", "x {{ title }}", {});
  c.addTemplate("sub/s.txt", "skip", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
