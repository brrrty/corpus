module.exports = (c) => {
  const proto = { v: 0 }; const o = Object.create(proto);
  c.addGlobalData("eleventyComputed.a", () => (data) => { proto.v = data.n; return o; });
  return { dir: { input: "src" }, markdownTemplateEngine: "njk" };
};
