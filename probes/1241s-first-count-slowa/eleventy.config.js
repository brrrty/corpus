module.exports = (c) => {
  const state = {};
  c.addAsyncFilter("slow", async (x) => x);
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    if (slug === "list") return 0;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    const n = all.filter((p) => p.data.seen).length; on(slug).seen = [slug]; if (slug === 'b1') return n > 0; return 1;
    return 1;
  });
  return { dir: { input: "src" } };
};
