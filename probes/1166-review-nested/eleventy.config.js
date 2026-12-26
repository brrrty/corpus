module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) p.data.nested.list.push(data.page.fileSlug);
    return 1;
  });
  return { dir: { input: "src" } };
};
