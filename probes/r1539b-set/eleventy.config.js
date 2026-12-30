module.exports = (c) => {
  const s = new Set();
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (data.collections.all.length) s.add(data.page.fileSlug); return s; });
  c.addFilter("n", (x) => [...x].join());
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
