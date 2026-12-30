import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  c.addPlugin(feedPlugin, feed("json", "/feed.json")); c.addPlugin((c) => { c.addFilter("dump", (s) => `"D${s.length}"`); c.addFilter("reverse", (a) => a); });
  return { dir: { input: "src" } };
};
