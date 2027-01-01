const by = (l) => l.sort((a, b) => a.inputPath < b.inputPath ? -1 : 1);
module.exports = (c) => {
  c.addCollection("c", (api) => api.getFilteredByTag("pg").map((p) => p.data.pagination.items[0]));
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("pg"); l[0].data.row.n = 3; l[0].fn = () => 1; return l; });

  return { dir: { input: "src" } };
};
