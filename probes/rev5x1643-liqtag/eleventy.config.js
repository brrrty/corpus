module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => (data) => { list.push(data.page.fileSlug); return list; });
  c.addLiquidTag("t", () => ({ parse() {}, render(ctx) { return "[" + ctx.getSync(["p"]).data.a + "]"; } }));
  return { dir: { input: "src" } };
};
