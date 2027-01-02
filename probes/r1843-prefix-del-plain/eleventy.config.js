module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addBundle("css", { delayed: true, toFileDirectory: "b" });
  return { pathPrefix: "/p/" };
};
