module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addShortcode("ctxMark", function () { return this.ctx.mark; });
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    await null; if (slug === 'b1') { Object.defineProperty(on('a1'), 'mark', { value: slug, enumerable: true }); }
    return 1;
  });
  return { dir: { input: "src" } };
};
