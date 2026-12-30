import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T & 'Q' <b>") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S & s", language: "en", base: "https://example.com/", author: { name: "A & B", email: "a@example.com" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  const i18n = await c.resolvePlugin("@11ty/eleventy/i18n-plugin");
  c.addPlugin(i18n, { defaultLanguage: "en" }); c.addPlugin((c) => { const o = c.getFilter("locale_url"); c.addFilter("locale_url", function (s, ...r) { return "w:" + o.call(this, s, ...r); }); });
  return { dir: { input: "src" } };
};
