module.exports = (c) => {
  let n = 0;
  c.addFilter("n", () => n);
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { n++; for (const p of api.getFilteredByTag("post")) if (p.j) p.k = 1; return []; });
  return { dir: { input: "src" } };
};
