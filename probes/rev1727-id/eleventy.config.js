module.exports = async (c) => {
  const { IdAttributePlugin } = await import("@11ty/eleventy");
  c.addPlugin(IdAttributePlugin);
  c.addBundle("css", { delayed: true }); c.addBundle("js");
};
