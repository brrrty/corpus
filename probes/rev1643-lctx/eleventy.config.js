module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addFilter("g", function(v){ return "["+this.context.environments.collections.post[0].data.a+"]"; });
  return { dir: { input: "src" } };
};
