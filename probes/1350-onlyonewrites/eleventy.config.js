module.exports = (c) => {
  let last; let n = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug; await null; if (s === "b1") { const o = data.collections.post.find((p) => p.fileSlug === "a1"); o.data.mark = s; } return s;
  });
  return { dir: { input: "src" } };
};
