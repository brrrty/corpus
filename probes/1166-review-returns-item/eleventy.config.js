module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    const l = data.collections.post ?? [];
    for (const p of l) (p.data.back ??= []).push(data.page.fileSlug);
    return l[0];
  });
  return { dir: { input: "src" } };
};
