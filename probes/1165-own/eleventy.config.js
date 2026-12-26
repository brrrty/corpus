module.exports = (c) => {
  c.addCollection("dated", (api) => {
    const list = api.getFilteredByTag("post");
    for (const p of list) p.label = "L" + p.fileSlug;
    return list;
  });
  c.addCollection("sorted", (api) =>
    api.getFilteredByGlob("src/p/*.md").sort((a, b) => {
      a.year = a.date.getUTCFullYear();
      b.year = b.date.getUTCFullYear();
      return b.date - a.date;
    }));
  c.addCollection("later", (api) =>
    api.getFilteredByTag("post").map((p) => `${p.label}/${p.year}`));
  c.addCollection("again", (api) => {
    const list = api.getFilteredByTag("post");
    for (const p of list) {
      p.label += "!";
      p.meta = { slug: p.fileSlug, tags: ["x", p.year] };
    }
    return list;
  });
  return { dir: { input: "src" } };
};
