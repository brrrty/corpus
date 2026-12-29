module.exports = (c) => {
  let last;
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    last = s; await null; return "x".repeat(300000) + last;
  });
  return { dir: { input: "src" } };
};
