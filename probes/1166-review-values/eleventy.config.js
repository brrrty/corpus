module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) {
      p.data.u = undefined; p.data.n = null; p.data.d = new Date(0); p.data.o = { a: { b: [1, { c: data.page.fileSlug }] } };
      p.data.count = (p.data.count || 0) + 1; p.data.title = p.data.title + "!"; p.data["we ird"] = 1; p.data.item = p; p.data.nan = NaN;
    }
    return 1;
  });
  return { dir: { input: "src" } };
};
