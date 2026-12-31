module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("f", (v) => "[" + v.data.a + "]");
  c.addFilter("f2", (d) => typeof d);
  return { dir: { input: "src" } };
};
