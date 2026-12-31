module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); for (const i of data.collections.post || []) i.data.first = list; return list; });
  
  return { dir: { input: "src" } };
};
