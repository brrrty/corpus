module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });c.addGlobalData("eleventyComputed.b", () => (d) => ({ l: d.a }));
  
  return { dir: { input: "src" } };
};
