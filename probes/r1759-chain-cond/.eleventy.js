module.exports = function (c) {
  c.addFilter("sh", (s) => s + "!"); if (process.env.NOPE) { c.setTemplateFormats(["html"]); }
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
