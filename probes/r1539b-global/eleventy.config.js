module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; list.push(data.page.fileSlug); return list; });
  c.addNunjucksGlobal("show", function () { return String(this.ctx.a); });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
