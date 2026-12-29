module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    if (!cache.has("x")) { await sleep(2); cache.set("x", data.collections.post.length); } return s + cache.get("x");
  });
  return { dir: { input: "src" } };
};
