module.exports = (c) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await sleep(130 - ({a1:5,a2:40,b1:80,b2:120})[s]); return s + data.collections.post.length;
  });
  return { dir: { input: "src" } };
};
