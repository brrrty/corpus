module.exports = (c) => {
  c.setTemplateFormats(["njk", "foo"]);
  c.on("eleventy.directories", () => { c.addExtension("foo", { compile: (s) => () => "foo " + s }); });
};
