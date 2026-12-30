import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  const u = (c, o) => { c.addFilter("htmlBaseUrl", (s) => `${o.n}:${s}`); }; u.eleventyPluginOptions = { unique: true }; c.addPlugin(u, { n: "one" }); c.addPlugin((c) => { c.addFilter("htmlBaseUrl", (s) => `mid:${s}`); }); c.addPlugin(u, { n: "two" });
  return { dir: { input: "src" } };
};
