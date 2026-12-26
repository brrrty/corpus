
module.exports = async function (c) {
  const by = (list) => list.sort((a, b) => b.data.rank - a.data.rank);
  c.addFilter("byRank", by);
  c.addFilter("titles", (l) => l.map((p) => p.data.title).join());
  const { feedPlugin } = await import("@11ty/eleventy-plugin-rss"); c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed.xml", collection: { name: "post", limit: 2 }, metadata: { language: "en", title: "T", subtitle: "S", base: "https://example.com/", author: { name: "A" } } });
  return { dir: { input: "src" } };
};
