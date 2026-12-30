module.exports = (c) => {
let m; const all = (api) => m ??= api.getAll(); c.addCollection("a", (api) => all(api).map(p => p.url)); c.addCollection("b", (api) => all(api).map(p=>p.url));
return { dir: { input: "src" } };
};
