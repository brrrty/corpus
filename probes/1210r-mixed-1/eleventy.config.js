module.exports = (c) => {
  c.addFilter("names", (collections) => Object.keys(collections).join(","));
  c.addTemplateFormats("foo");
  c.addExtension("foo", {
    outputFileExtension: "css",
    getData: async (inputPath) => {
      if (inputPath.includes("a.foo")) await new Promise((r) => setTimeout(r, 30));
      return { eleventyComputed: { layout: false, eleventyExcludeFromCollections: true } };
    },
    compileOptions: { permalink: () => (data) => `${data.page.filePathStem}.css` },
    compile: (text) => () => text,
  });
  return { dir: { input: "src" } };
};
