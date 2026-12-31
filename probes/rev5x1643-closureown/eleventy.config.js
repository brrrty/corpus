module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  let saved = [];
  c.addCollection("sv", (api) => { saved = api.getFilteredByTag("post"); return []; });
  c.addFilter("g", (v) => "[" + saved[0].data.a + "]");
  return { dir: { input: "src" } };
};
