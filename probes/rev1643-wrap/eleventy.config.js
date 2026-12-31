module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("f", v => "["+v.data.a+"]");c.addCollection("w", api => api.getFilteredByTag("post").map(i => ({url:i.url, data:{first:i}})));
  return { dir: { input: "src" } };
};
