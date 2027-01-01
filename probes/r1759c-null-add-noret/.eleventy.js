module.exports = function (c) {
  c.setTemplateFormats(null); c.addTemplateFormats("css");
  return { dir: { input: "src" } };
};
