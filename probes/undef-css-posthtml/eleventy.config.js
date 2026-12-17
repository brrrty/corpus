module.exports = (c) => {
  c.htmlTransformer.addPosthtmlPlugin("css", function () { return function () {}; });
  c.addTemplateFormats("txt2");
  c.addExtension("txt2", { read: true, outputFileExtension: "css", compile(content) { if (!content.includes("keep")) return; return () => "kept"; } });
  return {};
};
