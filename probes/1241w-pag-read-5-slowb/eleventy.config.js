module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b1') { await all.find((p) => p.url === '/pg/0/').template.read(); (on('a1').seen ??= []).push(slug); } if (slug === 'b2') { for (let i = 0; i < 5; i++) await null; (on('a1').seen ??= []).push(slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
