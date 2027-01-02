module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { getData: async () => ({ permalink: "/one/index.html" }), compile: (input) => () => input.trim().replace("one", "two") });
  
  return { dir: { input: "src" } };
};
