module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addGlobalData("eleventyComputed.rel", () => (data) => data.collections.post ? [...data.collections.post] : []);
  c.addFilter("as", (l) => l.map((i) => i.data.a.join()).join("/"));
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
