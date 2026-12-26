module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) (p.data.back ??= []).push(data.page.fileSlug);
    return 1;
  });
  c.addGlobalData("eleventyComputed.t2", () => (data) => data.out + ":" + (data.back ?? []).join("+"));
  return { dir: { input: "src" } };
};
