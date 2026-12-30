module.exports = (c) => {
c.addCollection("a", async (api) => { await new Promise(r=>setTimeout(r,20)); const l = api.getSortedByDate(); await null; l.forEach((p, i) => { p.k = i; }); return l; });
 return { dir: { input: "src" } };
};
