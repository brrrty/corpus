module.exports = function (c) {
  c.addTemplateFormats("css");
  c.addTemplate("sub/y.css", "virtual{}", {});
  return { dir: { input: "src" } };
};
