module.exports = (c) => {
  const state = {};
  
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b4') { on('a2').s = new Set(['x']); return 0; } data.mine = slug;
    return 1;
  });
  return { dir: { input: "src" } };
};
