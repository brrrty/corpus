
module.exports = async function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const { RenderPlugin } = await import("@11ty/eleventy"); c.addPlugin(RenderPlugin);
  return { dir: { input: "src" } };
};
