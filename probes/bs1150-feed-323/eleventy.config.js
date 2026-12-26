module.exports = async function (c) {
  const { feedPlugin } = await import("@11ty/eleventy-plugin-rss");
  c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed.xml", collection: { name: "posts" }, metadata: { title: "a\\b", base: "https://example.com/" } });
};
