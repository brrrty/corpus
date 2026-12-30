export default (c) => {
  let last, first; const cache = {};
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    if (cache[s]) return cache[s]; last = s; await null; return cache[s] = last === "p2-1" && s !== last ? "x" : s;
  });
  return { dir: { input: "src" } };
};
