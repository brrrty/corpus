module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b1' || slug === 'b2') { const t = all.find((p) => p.url === '/pg/' + (slug === 'b1' ? 0 : 1) + '/'); if (slug === 'b1') await t.template.read(); else { await null; await null; await null; } (on('a1').seen ??= []).push(slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
