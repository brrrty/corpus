module.exports = (c) => {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => "/same.css" }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
