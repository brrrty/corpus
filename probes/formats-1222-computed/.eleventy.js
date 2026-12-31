module.exports = function (c) {
  c.setTemplateFormats(["htm"].concat("l").join(""));
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
