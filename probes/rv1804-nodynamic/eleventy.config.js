module.exports = (c) => {
  c.addTemplateFormats("foo");
  
  c.addExtension("foo", {
    outputFileExtension: "css",
    compileOptions: { permalink: () => (d) => `/n-${d.pagination.pageNumber}.css` },
    compile: () => (d) => `${d.page.url} ${d.page.outputPath} ${d.pagination.links.join(",")} ${d.pagination.hrefs.join(",")} ${d.pagination.href.next}`,
  });
  return { dir: { input: "src" } };
};
