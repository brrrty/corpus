module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b1') { const o = on('a1').seen = { n: 1 }; setTimeout(() => { o.n = 2; }, 20); }
    return 1;
  });
  return { dir: { input: "src" } };
};
