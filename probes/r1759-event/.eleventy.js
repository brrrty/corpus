module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); c.setTemplateFormats(["md"]); c.on("eleventy.before", () => c.setTemplateFormats(["html"]));
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
