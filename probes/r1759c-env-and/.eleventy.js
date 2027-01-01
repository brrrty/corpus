module.exports = function (c) {
  c.setTemplateFormats(process.env.NOPE && ["html"]);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
