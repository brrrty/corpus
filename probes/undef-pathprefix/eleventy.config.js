module.exports = (c) => {
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { read: true, compile(content) { if (!content.includes("keep")) return; return () => "kept"; } });
  return { pathPrefix: "/sub/" };
};
