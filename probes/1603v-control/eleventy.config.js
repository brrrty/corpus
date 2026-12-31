module.exports = (c) => {
  c.addCollection("a", (api) => { for (const p of api.getFilteredByTag("post")) p.k = 1; return []; });
  return { dir: { input: "src" } };
};
