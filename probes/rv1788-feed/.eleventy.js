module.exports = async function (c) { let r = 0; c.addShortcode("n", () => String(++r));
  const { feedPlugin } = await import("@11ty/eleventy-plugin-rss");
  c.addPlugin(feedPlugin, { type: "rss", outputPath: "/feed.xml", collection: { name: "t", limit: 0 }, metadata: { language: "en", title: "T", subtitle: "s", base: "https://example.com/", author: { name: "A" } } });
  c.addTemplate("z.md", "z {% n %}", { tags: ["t"], date: "2020-01-02" });
  c.addTemplate("b.md", "b {% n %}", { tags: ["t"], date: "2020-01-03" });
  c.addPlugin(function two(c) { c.addTemplate("y.md", "y {% n %}", {tags: ["t"], date: "2020-01-04"}); c.addTemplate("c.md", "c {% n %}", {}); });
  return { templateFormats: ["md", "njk", "liquid", "html", "11ty.js"], dir: { input: "src" } }; };
