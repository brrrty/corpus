module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => api.getFilteredByTag("post").map((p) => { if (p.j) p.k = 1; return p; }));
  return { dir: { input: "src" } };
};
