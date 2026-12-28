module.exports = (c) => {
  let last;
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    last = data.page.fileSlug;
    await null;
    return last;
  });
  return { dir: { input: "src" } };
};
