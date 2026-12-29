module.exports = (c) => {
  const list = [];
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    await null; list.push(s); return list;
  });
  return { dir: { input: "src" } };
};
