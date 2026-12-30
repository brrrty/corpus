module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept = api.getFilteredByGlob("**/p/*.md"); });
c.addCollection("b", (api) => { kept.reverse(); return []; });
return { dir: { input: "src" } }; };
