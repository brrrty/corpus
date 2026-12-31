module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("f", (v) => "[" + v.data.a + "]");
  c.addGlobalData("eleventyComputed.b", () => (d) => "n" + d.a.length);
  return { dir: { input: "src" } };
};
