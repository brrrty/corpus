module.exports = (c) => { let kept, flag;
c.addCollection("a", (api) => { return kept = api.getFilteredByGlob("**/p/*.md"); });
c.addCollection("b", (api) => { api.getSortedByDate(); flag = true; return []; });
c.addCollection("c", (api) => { if (flag) kept.reverse(); return []; });
return { dir: { input: "src" } }; };
