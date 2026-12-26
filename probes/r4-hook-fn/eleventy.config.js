module.exports = (c) => {
  c.addTemplateFormats("foo");
  c.addExtension("foo", { outputFileExtension: "css", compileOptions: { permalink: () => (d) => `/n-${d.pagination.pageNumber}.css` }, compile: (text) => () => text });
  return { dir: { input: "src" } };
};
