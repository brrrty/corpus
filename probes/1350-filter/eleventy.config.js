module.exports = (c) => {
  let last; let n = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug; const f = c.getFilter("slugify"); await sleep(1); return f(s + " X y");
  });
  return { dir: { input: "src" } };
};
