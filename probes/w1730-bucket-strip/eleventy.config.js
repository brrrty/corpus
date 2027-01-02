const { feedPlugin } = require("@11ty/eleventy-plugin-rss");
module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addBundle("css", { delayed: true, toFileDirectory: "b" });
  c.addTransform("strip", (h) => h.replace(/\/\*[^]*?\*\//g, ""));
  return { pathPrefix: "/p/" };
};
