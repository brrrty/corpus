module.exports = (c) => { let kept;
c.addCollection("a", (api) => { return kept=[{url:"x"},{url:"y"}]; });
c.addCollection("b", (api) => { kept[0].url="z"; return []; });
return { dir: { input: "src" } }; };
