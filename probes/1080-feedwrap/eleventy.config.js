import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  c.addPlugin(feedPlugin, feed("atom", "/feed.xml")); c.addPlugin((c) => { const o = c.getFilter("htmlBaseUrl"); c.addFilter("htmlBaseUrl", function (s, ...r) { return o.call(this, s, ...r) + "?w"; }); });
  return { dir: { input: "src" } };
};
