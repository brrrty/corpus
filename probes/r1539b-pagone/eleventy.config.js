module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addFilter("as", (i) => [].concat(i.data.a).join());
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
