module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { compileOptions: { permalink: undefined }, compile: (input) => () => input.trim().replace("one", "two") });
  
  return { dir: { input: "src" } };
};
