module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); const f = ["html"]; c.setTemplateFormats(f);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
