module.exports = (c) => {
  let last;
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    if (s === "a1") { await new Promise((r) => setTimeout(r, 5)); return last; }
    last = s;
    return s;
  });
  return { dir: { input: "src" } };
};
