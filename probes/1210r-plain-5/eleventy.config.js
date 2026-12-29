module.exports = (c) => {
  c.addFilter("names", (collections) => Object.keys(collections).join(","));
  c.addTemplateFormats("foo");
  c.addExtension("foo", {
    outputFileExtension: "css",
    compileOptions: { permalink: () => (data) => `${data.page.filePathStem}.css` },
    compile: (text) => () => text,
  });
  return { dir: { input: "src" } };
};
