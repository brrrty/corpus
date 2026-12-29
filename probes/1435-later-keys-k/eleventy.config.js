module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all; if (!all.length) return 0;
    const slug = data.page.fileSlug; const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b1') { on('a1').s = new Set(['x']); on('a1').mark = 'new'; } if (slug === 'b2') return Object.keys(on('a1')).includes('mark') + '|' + ('mark' in on('a1'));
    return 1;
  });
  return { dir: { input: "src" } };
};
