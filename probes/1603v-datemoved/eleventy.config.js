module.exports = (c) => {
  c.addCollection("m", (api) => { for (const p of api.getFilteredByTag("post")) { p.fn = () => 1; p.date = new Date(p.inputPath.includes("one") ? 9e12 : 0); } return []; });
  c.addCollection("a", (api) => { const l = api.getFilteredByTag("post"); if (l[0].inputPath.includes("two")) l[0].k = 1; return []; });
  return { dir: { input: "src" } };
};
