
module.exports = async function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const R = (await import("@11ty/eleventy")).RenderPlugin; c.addPlugin(R);
  return { dir: { input: "src" } };
};
