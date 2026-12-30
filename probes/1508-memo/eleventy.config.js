module.exports = (c) => {
let m; const all = (api) => m ??= api.getSortedByDate(); c.addCollection("a", (api) => all(api)); c.addCollection("b", (api) => all(api).slice());
return { dir: { input: "src" } };
};
