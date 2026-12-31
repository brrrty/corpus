module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { const l = api.getFilteredByTag("post"); l.forEach((p, i) => { if (p.j) l[i].k = i; }); return []; });
  return { dir: { input: "src" } };
};
