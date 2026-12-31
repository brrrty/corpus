module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addCollection("w", (api) => [...api.getFilteredByTag("post"), { get url() { return "[" + api.getAll()[0].data.a + "]"; } }]);
  return { dir: { input: "src" } };
};
