module.exports = function (c) {
  c.addPlugin(require("./css-plugin"), {});
  c.addTemplate("i.md", "inline\n", { title: "t" }); c.addTemplateFormats("html");
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
