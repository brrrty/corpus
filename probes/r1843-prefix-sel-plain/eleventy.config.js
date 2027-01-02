module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addBundle("css", { bundleHtmlContentFromSelector: 'style', toFileDirectory: "b" });
  return { pathPrefix: "/p/" };
};
