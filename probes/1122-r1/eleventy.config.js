module.exports = (c) => {
  c.addCollection("dated", (api) => {
    const list = api.getFilteredByTag("post");
    for (const p of list) p.label = "L" + p.fileSlug;
    return list;
  });
  return { dir: { input: "src" } };
};
