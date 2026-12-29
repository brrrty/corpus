module.exports = (c) => {
  let last; let n = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    last = data.page.url; await null; return last;
  });
  return { dir: { input: "src" } };
};
