module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => {
    if (!data.collections.all.length) return "";
    list.push(data.page.fileSlug); return list; });
  c.addFilter("as",(l)=>require("util").inspect(l[0].data,{breakLength:1e9}).replace(/eleventyComputed: \{[^}]*\}/,"").match(/ a: \[[^\]]*\]/)?.[0]);
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};