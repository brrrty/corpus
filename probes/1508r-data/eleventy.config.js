module.exports = (c) => {
c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) p.data.k = 1; return []; });
 return { dir: { input: "src" } };
};
