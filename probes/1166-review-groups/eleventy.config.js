module.exports = (c) => {
  c.addCollection("grouped", (api) => [{ name: "g", items: api.getFilteredByTag("post") }]);
  c.addCollection("obj", (api) => ({ g: api.getFilteredByTag("post") }));
  c.addCollection("rev", (api) => api.getFilteredByTag("post").reverse());
  c.addGlobalData("eleventyComputed.out", () => (data) => {
    for (const p of data.collections.post ?? []) {
      if ((data.links ?? []).includes(Number(p.fileSlug.slice(1)))) (p.data.back ??= []).push(data.page.fileSlug);
    }
    return 1;
  });
  return { dir: { input: "src" } };
};
