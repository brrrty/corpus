module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addGlobalData("lst", () => list);
  return { dir: { input: "src" } };
};
