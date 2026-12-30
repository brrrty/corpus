module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept = api.getFilteredByGlob("**/p/*.md"); });
c.addCollection("b", (api) => { kept.reverse();return [Symbol("s")]; });
c.addCollection("c", (api) => { return kept.slice(); });
c.addCollection("e", (api) => { return kept; });
return { dir: { input: "src" } }; };
