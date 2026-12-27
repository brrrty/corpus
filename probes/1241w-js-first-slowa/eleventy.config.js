module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'j1') return all.some((p) => p.data.seen) ? 'had' : 'none'; if (slug === 'b2') (on('a1').seen ??= []).push(slug);
    return 1;
  });
  return { dir: { input: "src" } };
};
