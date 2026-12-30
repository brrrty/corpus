import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S", language: "en", base: "https://example.com/", author: { name: "A" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  const nj = (await import("nunjucks")).default; const i18n = await c.resolvePlugin("@11ty/eleventy/i18n-plugin"); c.setLibrary("njk", new nj.Environment()); c.addFilter("htmlBaseUrl", (s) => `body:${s}`); c.addFilter("locale_url", (s) => `body:${s}`); c.addPlugin(base); c.addPlugin(i18n, { defaultLanguage: "en" }); c.addPlugin((c) => { c.addJavaScriptFunction("htmlBaseUrl", (s) => `js:${s}`); });
  return { dir: { input: "src" } };
};
