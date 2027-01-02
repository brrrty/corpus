module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { compile: (input) => () => input.trim().replace("one", "two") });
  return { dir: { input: "src" }, htmlTemplateEngine: "foo" };
};
