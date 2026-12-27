module.exports = (c) => {

  c.addGlobalData("eleventyComputed.out", () => (data) => { Promise.resolve().then(() => { for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug); }); return 1; });
  return { dir: { input: "src" } };
};
