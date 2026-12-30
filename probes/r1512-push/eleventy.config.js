module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept = api.getFilteredByGlob("**/p/*.md"); });
c.addCollection("b", (api) => { kept.push(kept[0]);return [Symbol("s")]; });
return { dir: { input: "src" } }; };
