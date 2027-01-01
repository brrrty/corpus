module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("one.x", "---\ntags: [no]\n---\n{{ one }}", { tags: ["yes"], title: "O", date: new Date(0) });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
