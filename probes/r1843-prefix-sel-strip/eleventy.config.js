module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addBundle("css", { bundleHtmlContentFromSelector: 'style', toFileDirectory: "b" });
  c.addTransform("strip", (h) => h.replace(/\/\*[^]*?\*\//g, ""));
  return { pathPrefix: "/p/" };
};
