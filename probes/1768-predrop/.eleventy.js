module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addPreprocessor("drafts", "*", (data, content) => { if (data.draft) return false; });
  c.addTemplate("fm.x", "---\ndraft: true\n---\nplain", {});
  c.addTemplate("gone.x", "plain", { draft: true });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
