module.exports = (c) => {
c.addCollection("bad", (api) => { for (const p of api.getFilteredByTag("post")) p.fn = () => 1; return [1]; });c.addCollection("a", (api) => { const s = api.getFilteredByTag("series")[0]; for (const p of api.getFilteredByGlob("src/p/*.md")) p.k = s.url; return []; });
 return { dir: { input: "src" } };
};
