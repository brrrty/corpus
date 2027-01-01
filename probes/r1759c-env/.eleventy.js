module.exports = function (c) {
  c.setTemplateFormats(process.env.NOPE);
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
