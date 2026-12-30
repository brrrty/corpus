import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = { type: "atom", outputPath: "/feed.xml", collection: { name: "posts", limit: 0 }, metadata: { title: "T", subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } };
export default (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  c.addPlugin(feedPlugin, feed); c.addPlugin((c) => { c.addNunjucksFilter("dateToRfc3339", () => "MINE"); c.addFilter("htmlBaseUrl", (s) => `later:${s}`); });
  return { dir: { input: "src" } };
};
