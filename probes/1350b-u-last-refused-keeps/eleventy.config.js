module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    if (s === "b2") { await null; data.collections.post.find((p) => p.fileSlug === "a1").data.mark = s; return s; } last = s; await null; return last;
  });
  return { dir: { input: "src" } };
};
