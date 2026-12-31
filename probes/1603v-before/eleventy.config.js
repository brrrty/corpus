module.exports = (c) => {
  c.addCollection("e", (api) => { for (const p of api.getFilteredByTag("post")) { p.fn = () => 1; p.k = 1; } return []; });
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  return { dir: { input: "src" } };
};
