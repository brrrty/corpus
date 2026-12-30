module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addCollection("g", (api) => ({ size: api.getFilteredByTag("post") }));
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
