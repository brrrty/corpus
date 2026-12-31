module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", async (api) => { await null; for (const p of api.getFilteredByTag("post")) { await null; if (p.j) p.k = 1; } return []; });
  return { dir: { input: "src" } };
};
