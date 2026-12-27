module.exports = (c) => {
  const kept = [];
  c.addGlobalData("eleventyComputed.out", () => (data) => { for (const p of data.collections.post ?? []) p.data.back ??= kept; const n = kept.length; Promise.resolve().then(() => kept.push(data.page.fileSlug + n)); return 1; });
  return { dir: { input: "src" } };
};
