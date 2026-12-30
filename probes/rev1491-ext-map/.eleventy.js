module.exports = (c) => {
  c.setTemplateFormats(["njk", "foo"]);
  c.on("eleventy.extensionmap", () => { c.addExtension("foo", { compile: (s) => () => "foo " + s }); });
};
