module.exports = (c) => {
  let last; let n = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  let cache;
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    cache ??= sleep(3).then(() => data.collections.post.map((p) => p.fileSlug).sort()); const l = await cache; return l.join();
  });
  return { dir: { input: "src" } };
};
