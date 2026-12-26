module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => async (data) => {
    await null;
    for (const p of data.collections.post ?? []) {
      if ((data.links ?? []).includes(Number(p.fileSlug.slice(1)))) (p.data.back ??= []).push(data.page.fileSlug);
    }
    return 1;
  });
  return { dir: { input: "src" } };
};
