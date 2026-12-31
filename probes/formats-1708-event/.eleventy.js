module.exports = function (c) {
  c.on("eleventy.before", () => c.setTemplateFormats(["html"]));
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
