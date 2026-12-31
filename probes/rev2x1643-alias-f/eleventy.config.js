module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("f", (v) => String(v.data.a));
  return { dir: { input: "src" } };
};
