module.exports = (c) => {
  let last, n = 0; const seen = {}; const cache = new Map();
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  c.addAsyncFilter("up", async (v) => { await null; return v.toUpperCase(); });
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await null; return c.getFilter("slugify")(s + " X") + (await c.getFilter("up")(s));
  });
  return { dir: { input: "src" } };
};
