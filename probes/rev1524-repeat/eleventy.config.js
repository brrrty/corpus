export default (c) => {
  let last, first; const cache = {};
  c.addGlobalData("eleventyComputed.a", () => async (data) => {
    if (!data.collections.all.length) return "";
    const s = data.page.fileSlug;
    let t = s; while (cache[t]) t += "-2"; cache[t] = 1; last = s; await null; return last === "p2-1" && s !== last ? "x" : t;
  });
  return { dir: { input: "src" } };
};
