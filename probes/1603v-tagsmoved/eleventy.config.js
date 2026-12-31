module.exports = (c) => {
  c.addCollection("m", (api) => { for (const p of api.getFilteredByTag("post")) { p.fn = () => 1; p.data.tags = ["zz"]; } return []; });
  c.addCollection("a", (api) => { if (api.getFilteredByTag("zz").length) for (const p of api.getFilteredByGlob("src/p/*.md")) p.k = 1; return []; });
  return { dir: { input: "src" } };
};
