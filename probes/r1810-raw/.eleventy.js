module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { compileOptions: { permalink: "raw" }, compile: (input) => () => input.trim().replace("one", "two") });
  
  return { dir: { input: "src" } };
};
