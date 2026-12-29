module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  c.addGlobalData("eleventyComputed.b", () => async (data) => { if (!data.collections.all.length) return ""; await null; return "+" + (seen[data.page.fileSlug] = Object.keys(seen).length); });
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    last = s; await null; return last + data.b;
  });
  return { dir: { input: "src" } };
};
