module.exports = (c) => {
  c.addFilter("marks", (l) => l.map((p) => p.data.mark || "").join());
  c.addShortcode("ctxMark", function () { return this.ctx.mark; });
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const slug = data.page.fileSlug;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    await null; if (slug === 'b1') { on('a1').mark = slug; on('a1').list.push(slug); }
    return 1;
  });
  return { dir: { input: "src" } };
};
