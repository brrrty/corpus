module.exports = (c) => {
  let first = null, calls = 0;
  c.addGlobalData("eleventyComputed.a", () => (data) => {
    if (!data.collections.all.length) return "";
    const o = { next: "none" };
    if (++calls === 1) first = o;
    if (calls === 2) { first.next = data.page.fileSlug; first = null; }
    return o;
  });
  return { dir: { input: "src" } };
};
