module.exports = function (c) {
  c.addTemplateFormats("txt");
  c.addExtension("txt", { compile: (s, p) => (d) => "T[" + s + "]" + d.page.url });
  c.addTemplate("p.txt", "---\npagination:\n  data: items\n  size: 1\nitems: [1, 2]\n---\nbody", { tags: "t", date: new Date(86400000), permalink: (d) => "/p" + d.pagination.pageNumber + "/" });
  c.addTemplate("q.txt", "q", { tags: ["t"], date: new Date(0), eleventyComputed: { x: (d) => d.page.url } });
  return { templateFormats: ["md", "njk"], dir: { input: "src" } };
};
