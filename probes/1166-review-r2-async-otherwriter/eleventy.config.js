module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => async (data) => {
    if (data.page.fileSlug === 'n1') { await null; return (data.back ?? []).length; }
    for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug);
    return 1;
  });
  return { dir: { input: "src" } };
};
