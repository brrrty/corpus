module.exports = (c) => {
  c.addGlobalData("eleventyComputed.a", () => async function (data) {
    const all = data.collections.all;
    if (!all.length) return 0;
    const on = (s) => all.find((p) => p.fileSlug === s).data;
    if (data.page.fileSlug === "z") for (const s of "bcdef") { on(s).s = new Set(["x"]); on(s).mark = "new"; }
    return 1;
  });
  c.addShortcode("ctxMark", function () { return this.ctx.mark; });
  c.addShortcode("ctxAll", function () { return { ...this.ctx }.mark; });
  c.addShortcode("ctxOther", function () { return this.ctx.other; });
  return { dir: { input: "src" } };
};
