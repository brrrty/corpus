module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { for (const p of api.getFilteredByTag("post")) { p.data.n0 = 1; if (p.j) ++p.data.k; } return []; });
  return { dir: { input: "src" } };
};
