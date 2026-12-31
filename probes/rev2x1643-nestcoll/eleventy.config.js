module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addCollection("w", (api) => { const l = api.getFilteredByTag("post"); for (const i of l) i.data.meta.l = i.data.a; return l; });
  return { dir: { input: "src" } };
};
