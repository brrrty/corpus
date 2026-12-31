module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.j = 1; return []; });
  c.addCollection("b", (api) => { for (const p of api.getFilteredByTag("post")) if (p.j) delete p.data["title"]; return []; });
  return { dir: { input: "src" } };
};
