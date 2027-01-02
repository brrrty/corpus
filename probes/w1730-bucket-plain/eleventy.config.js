const { feedPlugin } = require("@11ty/eleventy-plugin-rss");
module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addBundle("css", { delayed: true, toFileDirectory: "b" });

  return { pathPrefix: "/p/" };
};
