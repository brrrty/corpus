module.exports = (c) => {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => undefined }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
