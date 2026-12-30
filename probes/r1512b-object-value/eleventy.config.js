module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept = { n: 1 }; });
c.addCollection("b", (api) => { kept.n = 2; kept.m = 3; return []; });
return { dir: { input: "src" } }; };
