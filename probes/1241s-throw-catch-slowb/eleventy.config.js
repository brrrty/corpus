module.exports = (c) => {
  const state = {};
  c.addAsyncFilter("slow", async (x) => x);
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    if (slug === "list") return 0;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug[0] === 'b') { try { await Promise.reject(1); } catch { (on('a1').seen ??= []).push(slug); } }
    return 1;
  });
  return { dir: { input: "src" } };
};
