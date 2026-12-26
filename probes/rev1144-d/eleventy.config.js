const { feedPlugin } = require("@11ty/eleventy-plugin-rss");
module.exports = (c) => {
  c.addBundle("svg", { delayed: true });
  const mark = (name) => (h) => h + "<i>" + name + (h.includes("EleventyBundle") ? ":out" : ":in") + "</i>";
  c.addPlugin((c) => { c.addTransform("queued", mark("queued")); });
  c.addTransform("own", mark("own"));
  c.addPlugin(feedPlugin, { type: "atom", outputPath: "/feed.xml", collection: { name: "posts", limit: 0 }, metadata: { language: "en", title: "T", subtitle: "S", base: "https://example.com/", author: { name: "A" } } });
  return { dir: { input: ".", output: "_site" } };
};
