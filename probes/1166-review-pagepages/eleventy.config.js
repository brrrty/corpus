module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.all ?? []) (p.data.back ??= []).push(data.page.url);
    return 1;
  });
  return { dir: { input: "src" } };
};
