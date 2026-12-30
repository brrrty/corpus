module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addShortcode("first", function () { return String(this.ctx.collections.post[0].data.a); });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
