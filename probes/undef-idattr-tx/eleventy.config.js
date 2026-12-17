module.exports = async (c) => {
  const { IdAttributePlugin } = await import("@11ty/eleventy");
  c.addPlugin(IdAttributePlugin);
  c.addTransform("0", function (content) { console.log("EARLY", this.page.outputPath, typeof content, JSON.stringify(content)); return content; });
  c.addTransform("late", function (content) { console.log("LATE", this.page.outputPath, typeof content, JSON.stringify(content)); return typeof content === "string" ? content + "!" : content; });
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { read: true, compile(content) { if (!content.includes("keep")) return; return () => "kept"; } });
  return {};
};
