module.exports = (c) => {
  c.addCollection("mine", (api) => {
    const all = api.getAll();
    for (const p of all) if (p.fileSlug !== "z") { p.data.mark = "new"; p.data.s = new Set(["x"]); }
    return all;
  });
  c.addShortcode("ctxMark", function () { return this.ctx.mark; });
  c.addShortcode("ctxAll", function () { return { ...this.ctx }.mark; });
  c.addShortcode("ctxOther", function () { return this.ctx.other; });
  return { dir: { input: "src" } };
};
