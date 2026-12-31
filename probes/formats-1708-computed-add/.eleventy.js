module.exports = function (c) {
  c.setTemplateFormats(["htm"].concat("l").join("")); c.addTemplateFormats("njk");
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
