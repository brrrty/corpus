module.exports = (c) => {
let n = 0; c.addCollection("a", (api) => { n++; return api.getSortedByDate(); }); c.addCollection("b", () => [n]);
return { dir: { input: "src" } };
};
