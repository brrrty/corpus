module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { for (const p of api.getFilteredByTag("post")) { try { if (p.j) p.k = 1; } catch { p.k = 2; } } return []; });
  return { dir: { input: "src" } };
};
