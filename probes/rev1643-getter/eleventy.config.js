module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addCollection("w", api => api.getFilteredByTag("post").map(i => ({get url(){ return "["+i.data.a+"]"; }})));
  return { dir: { input: "src" } };
};
