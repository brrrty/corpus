module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => async (data) => {
    for (const n of data.links ?? []) {
      await null;
      const p = (data.collections.post ?? []).find((x) => x.fileSlug === "n" + n);
      if (p) (p.data.back ??= []).push(data.page.fileSlug);
    }
    return 1;
  });
  return { dir: { input: "src" } };
};
