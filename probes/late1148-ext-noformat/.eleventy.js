module.exports = (c) => {
  c.on("eleventy.config", () => { c.addExtension("foo", { compile: (s) => () => "foo " + s }); c.addTemplateFormats("foo"); });
};
