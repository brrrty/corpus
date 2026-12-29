module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    last = data.page; await null; return last.fileSlug;
  });
  return { dir: { input: "src" } };
};
