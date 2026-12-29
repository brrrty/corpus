module.exports = (c) => {
  let last; let n = 0; const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const s_ = (d) => d.page.fileSlug.slice(1);
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const k = 4 - (Number(s_(data)) || 0); await sleep(k * 5); return String(++n);
  });
  return { dir: { input: "src" } };
};
