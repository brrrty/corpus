module.exports = (c) => {
  const o = { v: 0 };
  c.addGlobalData("eleventyComputed", { a: () => o, b: (data) => { o.v = data.n; return o; } });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
