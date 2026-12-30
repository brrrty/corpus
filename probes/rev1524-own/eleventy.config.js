export default (c) => {
  let last, first; const cache = {};
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    data.seen = (data.seen || "") + "!"; const t = s + data.seen; await null; return t;
  });
  return { dir: { input: "src" } };
};
