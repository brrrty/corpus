module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => async (data) => {
    if (data.page.fileSlug === 'n1') await new Promise((r) => setTimeout(r, 20));
    for (const p of data.collections.post ?? []) {
      if ((data.links ?? []).includes(Number(p.fileSlug.slice(1)))) (p.data.back ??= []).push(data.page.fileSlug);
    }
    return 1;
  });
  return { dir: { input: "src" } };
};
