module.exports = (c) => {
  c.addCollection("bad", (api) => { for (const p of api.getFilteredByTag("post")) p.fn = () => 1; return [1]; });
  c.addCollection("a", (api) => { const s = api.getFilteredByTag("series"); if (!s.length) return []; for (const p of api.getFilteredByGlob("src/p/*.md")) p.k = s.length; return []; });
  return { dir: { input: "src" } };
};
