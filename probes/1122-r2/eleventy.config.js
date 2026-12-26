module.exports = (c) => {
  c.addGlobalData("eleventyComputed.links", () => (data) => {
    for (const p of data.collections.post ?? []) {
      p.data.backlinks ??= [];
      if (!p.data.backlinks.includes(data.page.url)) p.data.backlinks.push(data.page.url);
    }
    return [];
  });
  return { dir: { input: "src" } };
};
