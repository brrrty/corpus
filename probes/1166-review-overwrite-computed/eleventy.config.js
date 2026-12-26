module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) p.data.t2 = 'w' + data.page.fileSlug;
    return 1;
  });
  c.addGlobalData("eleventyComputed.t2", () => (data) => "x" + data.title);
  return { dir: { input: "src" } };
};
