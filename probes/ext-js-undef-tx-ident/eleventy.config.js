module.exports = function (c) {
  c.addTemplateFormats("js");
  c.addExtension("js", {
    outputFileExtension: "js", read: true, useLayouts: false,
    compile: async (content, path) => { if (!path.includes("src/assets/js")) return; return async () => "X"; },
  });
  c.addTransform("ident", function (content, outputPath) {
    console.log("TRANSFORM", outputPath, typeof content);
    return content;
  });
  return { dir: { input: "src", output: "_site" } };
};
