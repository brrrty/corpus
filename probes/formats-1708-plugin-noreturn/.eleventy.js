module.exports = function (c) {
  c.addPlugin((p) => p.setTemplateFormats(["html"]));
  return { dir: { input: "src" } };
};
