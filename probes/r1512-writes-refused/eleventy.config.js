module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept = api.getFilteredByGlob("**/p/*.md"); });
c.addCollection("b", (api) => { for (const p of kept) p.data.k = 1; kept.reverse(); return []; });
return { dir: { input: "src" } }; };
