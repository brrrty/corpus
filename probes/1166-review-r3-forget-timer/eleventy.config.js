module.exports = (c) => {
  const kept = [];
  c.addGlobalData("eleventyComputed.out", () => (data) => { for (const p of data.collections.post ?? []) p.data.back ??= kept; setTimeout(() => kept.push(data.page.fileSlug), 5); return 1; });
  return { dir: { input: "src" } };
};
