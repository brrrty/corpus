const { feedPlugin } = require("@11ty/eleventy-plugin-rss");
module.exports = (c) => {
  c.addBundle("css", { toFileDirectory: "dist", bundleHtmlContentFromSelector: "style" });
  c.addBundle("js", { toFileDirectory: "dist", bundleHtmlContentFromSelector: "script" });
  c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed/feed.xml", collection: { name: "posts", limit: 10 }, metadata: { language: "en", title: "t", subtitle: "s", base: "https://example.org/", author: { name: "n" } } });
  return { dir: { input: ".", output: "_site" } };
};
