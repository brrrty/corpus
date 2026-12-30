module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept = [{ url: "x" }, { url: "y" }]; });
c.addCollection("b", (api) => { for (const g of kept) g.count = 5; return []; });
return { dir: { input: "src" } }; };
