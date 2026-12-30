module.exports = (c) => {
  c.addCollection("a", (api) => {
    const l = api.getFilteredByTag("post");
    for (const p of l) { p.date = new Date(p.fileSlug == "one" ? 4e12 : 1e12); }
    return l;
  });
  c.addCollection("b", (api) => { const l = api.getFilteredByTag("post"); for (const p of l) p.data.k = 5; return l; });
  return { dir: { input: "src" } };
};
