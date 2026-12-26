module.exports = (c) => {
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) Object.assign(p.data, { back: [...(p.data.back ?? []), data.page.fileSlug] });
    return 1;
  });
  return { dir: { input: "src" } };
};
