module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'j1' || slug === 'b1') { await all.find((p) => p.url === data.page.url).template.read(); (on('a1').seen ??= []).push(data.page.url); }
    return 1;
  });
  return { dir: { input: "src" } };
};
