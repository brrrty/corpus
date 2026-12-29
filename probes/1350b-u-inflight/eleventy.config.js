module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    if (!last) last = sleep(5).then(() => data.collections.post.length); return s + (await last);
  });
  return { dir: { input: "src" } };
};
