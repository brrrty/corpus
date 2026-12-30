import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = { type: "atom", outputPath: "/feed.xml", collection: { name: "posts", limit: 0 }, metadata: { title: "T", subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } };
export default (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  c.addPlugin(base); c.addPlugin(async (c) => { await c.namespace("x_", () => c.addFilter("htmlBaseUrl", (s) => `ns:${s}`)); });
  return { dir: { input: "src" } };
};
