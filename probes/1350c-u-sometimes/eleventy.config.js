module.exports = (c) => {
  let last;
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    last = s; if (s === "b2") await null; return last;
  });
  return { dir: { input: "src" } };
};
