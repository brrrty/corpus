module.exports = (c) => {
  const set = (p) => { p.k = 1; };
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { for (const p of api.getFilteredByTag("post")) if (p.j) set(p); return []; });
  return { dir: { input: "src" } };
};
