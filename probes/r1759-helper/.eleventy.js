module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); const h = (x) => x.setTemplateFormats(["html"]); c.setTemplateFormats(["md"]); h(c);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
