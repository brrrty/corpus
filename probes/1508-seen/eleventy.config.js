module.exports = (c) => {
const seen = []; c.addCollection("a", (api) => { for (const p of api.getSortedByDate()) seen.push(p.fileSlug); return []; }); c.addCollection("b", () => seen.slice().sort());
return { dir: { input: "src" } };
};
