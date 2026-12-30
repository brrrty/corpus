module.exports = (c) => {
const list=[]; c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });c.addCollection("mine",(api)=>api.getFilteredByTag("post").map((p)=>({title:p.fileSlug,item:p})));
  return { dir: { input: "src" } };
};
