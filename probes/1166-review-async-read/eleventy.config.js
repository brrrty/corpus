module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => async (data) => {
    const seen = (data.back ?? []).length;
    await null;
    for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug + seen + (data.back ?? []).length);
    return 1;
  });
  return { dir: { input: "src" } };
};
