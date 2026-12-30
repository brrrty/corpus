module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addFilter("as", function () { return String(this.ctx.posts[0].data.a); });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
