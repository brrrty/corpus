module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  let saved = [];
  c.addCollection("sv", (api) => { saved = api.getFilteredByTag("post"); return []; });
  c.addFilter("w", (v) => { for (const i of saved) i.data.title = i.data.a; return v; });
  return { dir: { input: "src" } };
};
