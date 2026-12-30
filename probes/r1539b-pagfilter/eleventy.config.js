module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addFilter("as", (l) => l.map((i) => [].concat(i.data.a).join()).join("/"));
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
