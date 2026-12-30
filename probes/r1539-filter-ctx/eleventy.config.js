module.exports = (c) => {
const list=[]; c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });c.addFilter("ca", function(x){ return this.ctx ? this.ctx.a.join(",") : "none"; });
  return { dir: { input: "src" } };
};
