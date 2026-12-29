module.exports = (c) => {
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await null; return { d: new Date(0), m: [...new Map([[s, 1]])], u: undefined, t: data.collections.post.map((p) => p.url) };
  });
  return { dir: { input: "src" } };
};
