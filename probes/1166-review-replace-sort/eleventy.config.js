module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) { p.data.back = (p.data.back ?? []).concat(data.page.fileSlug); p.data.back.sort().reverse(); p.data.back.length = Math.min(p.data.back.length, 2); }
    return 1;
  });
  return { dir: { input: "src" } };
};
