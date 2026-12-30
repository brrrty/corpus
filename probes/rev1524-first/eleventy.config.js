export default (c) => {
  let last, first; const cache = {};
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    first ??= s; await null; return first === "p3-1" && s !== first ? "x" : s;
  });
  return { dir: { input: "src" } };
};
