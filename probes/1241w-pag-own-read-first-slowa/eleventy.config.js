module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (data.pagination || slug === 'b1') { const me = all.find((p) => p.url === data.page.url); if (me) { await me.template.read(); (on('a1').seen ??= []).push(data.page.url); } }
    return 1;
  });
  return { dir: { input: "src" } };
};
