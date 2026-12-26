import { feedPlugin } from "@11ty/eleventy-plugin-rss";
export default function (c) {
  c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed.xml", collection: { name: "all", limit: 0 }, metadata: { language: "en", title: "T", subtitle: "s", base: "https://example.com/", author: { name: "N" } } });
  return { templateFormats: ["md"], dir: { input: "src" } };
}
