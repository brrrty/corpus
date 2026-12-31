module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { for (const p of api.getFilteredByTag("post")) { const { data } = p; if (p.j) data.k = 1; } return []; });
  return { dir: { input: "src" } };
};
