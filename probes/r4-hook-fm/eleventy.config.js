module.exports = (c) => {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: (l) => (d) => l.replace("N", d.pagination.pageNumber) }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
