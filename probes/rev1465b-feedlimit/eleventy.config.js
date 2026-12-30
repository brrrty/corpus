import rss, { feedPlugin } from "@11ty/eleventy-plugin-rss";
const feed = (type, outputPath, title = "T & 'Q' <b>") => ({ type, outputPath, collection: { name: "posts", limit: 0 }, metadata: { title, subtitle: "S & s", language: "en", base: "https://example.com/", author: { name: "A & B", email: "a@example.com" } } });
export default async (c) => {
  const base = c.resolvePlugin("@11ty/eleventy/html-base-plugin");
  const i18n = await c.resolvePlugin("@11ty/eleventy/i18n-plugin");
  c.addPlugin(feedPlugin, { ...feed("atom", "/feed.xml"), collection: { name: "posts", limit: 1 }, stylesheet: "s.xsl", templateData: { eleventyExcludeFromCollections: true } }); c.addPlugin((c) => { c.addNunjucksFilter("dateToRfc3339", (d) => "R" + d.getTime()); c.addNunjucksFilter("dateToRfc822", (d) => "R" + d.getTime()); });
  return { dir: { input: "src" } };
};
