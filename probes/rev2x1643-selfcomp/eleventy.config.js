module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); data.first = list; return list; });
  
  return { dir: { input: "src" } };
};
