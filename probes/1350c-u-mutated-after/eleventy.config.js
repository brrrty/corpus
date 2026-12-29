module.exports = (c) => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await null; const o = { n: s }; setTimeout(() => { o.n = s + "!"; }, 5); return o;
  });
  return { dir: { input: "src" } };
};
