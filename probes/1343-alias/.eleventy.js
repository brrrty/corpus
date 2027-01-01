module.exports = function (c) {
  c.addTemplateFormats("x");
  c.addExtension("x", { key: "11ty.js" });
  c.addTemplate("v.x", "module.exports = () => 'from content';", {});
  return { templateFormats: ["md"], dir: { input: "src" } };
};
