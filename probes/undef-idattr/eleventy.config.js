module.exports = async (c) => {
  const { IdAttributePlugin } = await import("@11ty/eleventy");
  c.addPlugin(IdAttributePlugin);
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { read: true, compile(content) { if (!content.includes("keep")) return; return () => "kept"; } });
  return {};
};
