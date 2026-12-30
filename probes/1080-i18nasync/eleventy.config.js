import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  const i18n = await c.resolvePlugin("@11ty/eleventy/i18n-plugin"); c.addAsyncFilter("locale_url", async (s) => `body:${s}`); c.addPlugin(i18n, { defaultLanguage: "en" });
  return { dir: { input: "src" } };
};
