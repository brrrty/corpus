module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s, p) => (d) => "T[" + s + "]" + d.page.url });
  c.addTemplate("j.txt", "---js\n{ title: 'x', layout: 'l.njk' }\n---\nbody", {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
