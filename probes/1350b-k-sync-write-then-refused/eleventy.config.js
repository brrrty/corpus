module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    (data.collections.post.find((p) => p.fileSlug === "a1").data.mark ??= []).push(s); await null; if (s === "b1") { data.collections.post.find((p) => p.fileSlug === "a2").data.mark = s; } return s;
  });
  return { dir: { input: "src" } };
};
