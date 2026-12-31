module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); data.meta.l = list; return list; });
  
  return { dir: { input: "src" } };
};
