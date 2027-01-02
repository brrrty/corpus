module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", {  compile: (input) => () => input.startsWith("/") ? "" : input });
  
  return { dir: { input: "src" } };
};
