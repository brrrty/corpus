module.exports = (c) => {
  const state = {};
  c.addFilter('kept', () => state.l.join('+'));
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug[0] === 'b') { state.l = (on('a1').seen ??= []); state.l.push(slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
