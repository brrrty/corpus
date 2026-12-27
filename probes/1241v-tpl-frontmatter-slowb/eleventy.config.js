module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug[0] === 'b') { const t = await all.find((p) => p.fileSlug === slug).template.read(); (on('a1').seen ??= []).push(t.content.trim() + slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
