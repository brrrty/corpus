module.exports = (c) => {

  c.addGlobalData("eleventyComputed.out", () => (data) => { const x = data.x; for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug); return 1; });
  return { dir: { input: "src" } };
};
