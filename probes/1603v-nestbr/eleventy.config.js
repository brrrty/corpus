module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { const l = api.getFilteredByTag("post"); const o = [0, 1]; if (l[0].j) l[o[0]].k = 7; return []; });
  return { dir: { input: "src" } };
};
