module.exports = async (c) => {
  const { IdAttributePlugin } = await import("@11ty/eleventy");
  c.addPlugin(IdAttributePlugin);
  return {};
};
