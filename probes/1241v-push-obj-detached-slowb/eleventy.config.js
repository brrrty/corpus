module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug[0] === 'b') { const o = { n: 1 }; (on('a1').seen ??= []).push(o); (async () => { for (let i = 0; i < 30; i++) await null; o.n = slug; })(); }
    return 1;
  });
  return { dir: { input: "src" } };
};
