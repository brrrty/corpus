module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug === 'b1') { on('a1').a = 'w'; on('a2').mark = 'm'; on('b2').mark = 'm'; }
    return 1;
  });
  return { dir: { input: "src" } };
};
