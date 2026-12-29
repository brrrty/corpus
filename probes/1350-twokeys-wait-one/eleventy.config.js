module.exports = (c) => {
  let last;
  c.addGlobalData("eleventyComputed.a", () => (data) => { if (!data.collections.all.length) return ""; last = data.page.fileSlug; return last; });
  c.addGlobalData("eleventyComputed.b", () => async (data) => { if (!data.collections.all.length) return ""; await null; return last; });
  return { dir: { input: "src" } };
};
