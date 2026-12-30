module.exports = (c) => {
let last = ["none"]; c.addCollection("a", (api) => { last = api.getSortedByDate().map((p) => p.url); return []; }); c.addCollection("b", () => last);
return { dir: { input: "src" } };
};
