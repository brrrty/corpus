module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  const { feedPlugin } = await import("@11ty/eleventy-plugin-rss");
  c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed.xml", collection: { name: "posts", limit: 0 }, metadata: { language: "en", title: "T", subtitle: "S", base: "https://example.com/", author: { name: "A" } } });
  c.addBundle("css", { bundleHtmlContentFromSelector: 'style', toFileDirectory: "b" });
  c.addTransform("see", (h) => h.replace(/\/\*__EleventyBundle/g, "/*SEEN"));
};
