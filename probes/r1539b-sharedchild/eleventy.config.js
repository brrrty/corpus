module.exports = (c) => {
  const kid = { v: 0 };
  c.addGlobalData("eleventyComputed.a", () => (data) => { kid.v = data.n % 2; return { kid }; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
