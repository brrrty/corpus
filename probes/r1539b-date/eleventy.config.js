module.exports = (c) => {
  const d = new Date(0);
  c.addGlobalData("eleventyComputed.a", () => (data) => { d.setTime(data.n * 1000); return d; });
  c.addFilter("t", (x) => x.getTime());
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
