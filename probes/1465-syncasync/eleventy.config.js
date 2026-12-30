import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = { type: "atom", outputPath: "/feed.xml", collection: { name: "posts", limit: 0 }, metadata: { title: "T", subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } };
export default (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  c.addPlugin(rss); c.addPlugin((c) => { c.addFilter("transformWithHtmlBase", (s) => "SYNC"); c.addNunjucksFilter("htmlToAbsoluteUrls", (s) => "SYNC2"); });
  return { dir: { input: "src" } };
};
