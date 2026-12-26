module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => async (data) => {
    for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug);
    await null;
    return (data.back ?? []).join('+');
  });
  return { dir: { input: "src" } };
};
