module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addShortcode("ctxMark", function () { return this.ctx.mark; });
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (slug[0] === 'b') (on('a1').seen ??= []).push(slug); if (slug === 'b4') on('a2').s = new Set(['x']);
    return 1;
  });
  return { dir: { input: "src" } };
};
