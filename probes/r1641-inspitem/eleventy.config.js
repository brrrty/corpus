module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => {
    if (!data.collections.all.length) return "";
    list.push(data.page.fileSlug); return list; });
  c.addFilter("as",(l)=>require("util").inspect(l,{breakLength:1e9,depth:5}).replace(/eleventyComputed: \{[^}]*\}/g,"").match(/ a: \[[^\]]*\]/)?.[0]);
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};