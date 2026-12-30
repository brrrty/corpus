module.exports = (c) => {
  c.setTemplateFormats(["njk", "foo"]);
  c.on("eleventy.before", () => { c.addExtension("foo", { compile: (s) => () => "foo " + s }); });
};
