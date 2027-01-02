module.exports = function (c) {
  c.addTemplateFormats("foo");
  c.addExtension("foo", {  compile: async (input) => async () => input.trim().replace("one", "two") });
  
  return { dir: { input: "src" } };
};
