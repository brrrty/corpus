module.exports = (c) => {
  c.addPlugin(require("@11ty/eleventy-plugin-rss"));
  c.addBundle("css", { bundleHtmlContentFromSelector: "style" });
  c.addTransform("own", (s) => s.replace("<p>", "<p>own" + (s.includes(".page{}") ? ":in " : ":out ")));
};
