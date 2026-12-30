module.exports = (c) => {
  c.setTemplateFormats(["njk", "foo"]);
  c.on("eleventy.config", () => { c.addExtension("foo", { compile: (s) => () => "foo " + s }); });
};
