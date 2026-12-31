module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addGlobalData("eleventyComputed.b", () => (d) => "<" + d.a + ">");
  return { dir: { input: "src" } };
};
