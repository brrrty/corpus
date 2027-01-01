module.exports = async (c) => {
  const { HtmlBasePlugin } = await import("@11ty/eleventy");
  c.addPlugin(HtmlBasePlugin);
  c.addBundle("css", { delayed: true, toFileDirectory: "b" }); c.addBundle("js", { toFileDirectory: "b" });
  c.addTransform("len", (h) => h + "|" + h.length);
  return { pathPrefix: "/p/" };
};
