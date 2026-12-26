module.exports = function (c) {
  c.setTemplateFormats(["html"]);
  c.addPlugin(require("./css-plugin"), {});
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
