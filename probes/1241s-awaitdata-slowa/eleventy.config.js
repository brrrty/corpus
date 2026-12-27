module.exports = (c) => {
  const state = {};
  c.addAsyncFilter("slow", async (x) => x);
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    if (slug === "list") return 0;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b1') { await all[0].data; (on('a1').seen ??= []).push(slug); } if (slug === 'b2') { await null; (on('a1').seen ??= []).push(slug); } if (slug === 'b3') { await data.page; (on('a1').seen ??= []).push(slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
