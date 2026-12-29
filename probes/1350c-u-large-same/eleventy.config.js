module.exports = (c) => {
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await null; return "x".repeat(300000) + data.collections.post.length;
  });
  return { dir: { input: "src" } };
};
