module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("w", function (v) { for (const i of this.ctx.collections.post) i.data.title = i.data.a; return v; });
  return { dir: { input: "src" } };
};
