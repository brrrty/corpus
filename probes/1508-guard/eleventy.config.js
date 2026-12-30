module.exports = (c) => {
let done; c.addCollection("a", (api) => { if (done) return []; done = true; for (const p of api.getSortedByDate()) p.k = 1; return []; });
return { dir: { input: "src" } };
};
