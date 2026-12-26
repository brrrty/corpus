module.exports = (c) => {
  c.addCollection("grouped", (api) => [{ name: "g", items: api.getFilteredByTag("post") }]);
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const g of data.collections.grouped ?? []) for (const p of g.items ?? []) (p.data.back ??= []).push(data.page.fileSlug);
    return 1;
  });
  return { dir: { input: "src" } };
};
