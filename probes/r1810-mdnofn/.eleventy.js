module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", {  compile: (input) => input.startsWith("/") ? undefined : () => input });
  
  return { dir: { input: "src" }, markdownTemplateEngine: "foo" };
};
