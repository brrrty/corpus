module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addCollection("w", (api) => api.getFilteredByTag("post").reverse());
  return { dir: { input: "src" } };
};
